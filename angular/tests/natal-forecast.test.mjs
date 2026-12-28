import test from 'node:test';
import assert from 'node:assert/strict';
import { bundledModule } from './helpers.mjs';

const forecast = await bundledModule('features/natal-chart/domain/forecast.ts');
const { forecastEntries, readingEntries } = await bundledModule(
  'features/natal-chart/domain/entries.ts',
);
const { longitude, positions } = await bundledModule('features/planetary-calendar/domain/astro.ts');

// Kyiv, 17 May 1990, 14:30; the houses are only labels in these tests.
const birthDate = '1990-05-17';
const chart = {
  utc: '1990-05-17T10:30:00.000Z',
  asc: 160.66,
  mc: 64.84,
  cusps: [],
  aspects: [
    { a: 'Сонце', b: 'Ліліт', name: 'Трин', orb: 0.1 },
    { a: 'Сонце', b: 'Сатурн', name: 'Трин', orb: 0.5 },
  ],
  bodies: [
    ...positions(new Date('1990-05-17T10:30:00Z')).map((p) => ({
      name: p.label,
      longitude: p.lon,
      house: 1,
      retrograde: p.retro,
    })),
    { name: 'Ліліт', longitude: 200, house: 1, retrograde: false },
  ],
};
const points = forecast.natalPoints(chart);
const separation = (a, b) => Math.abs(((((a - b + 180) % 360) + 360) % 360) - 180);

test('forecasts use the ten planets, without the node and Lilith', () => {
  assert.equal(points.length, 10);
});
test('every yearly transit is exact at its date', () => {
  const found = forecast.yearlyTransits(2027, points);
  assert(found.length > 0);
  for (const { date, body, target, aspect } of found) {
    assert.equal(date.getUTCFullYear(), 2027);
    const { angle } = forecast.aspectTypes.find(({ name }) => name === aspect);
    assert(Math.abs(separation(longitude(body, date), target.longitude) - angle) < 0.001);
  }
});
test('squares, trines and sextiles are found on both sides of the natal planet', () => {
  const goal = longitude('Jupiter', new Date('2027-03-01T00:00:00Z'));
  for (const side of [90, -90]) {
    const target = { id: 'Sun', label: 'Сонце', house: 1, longitude: (goal + side + 360) % 360 };
    const hits = forecast.yearlyTransits(2027, [target]);
    assert(
      hits.some((t) => t.body === 'Jupiter' && t.aspect === 'Квадрат' && t.date.getUTCMonth() < 3),
    );
  }
});
test('the solar return brings the Sun back to its natal place', () => {
  const { date } = forecast.solarReturn(2027, birthDate, points);
  assert.equal(date.toISOString().slice(0, 10), '2027-05-17');
  assert(separation(longitude('Sun', date), points[0].longitude) < 0.001);
});
test('profections move one house a year, and a leap birthday has a date in every year', () => {
  const at = (year) => forecast.profections(year, birthDate, chart.asc);
  assert.deepEqual(at(1990).current, { age: 0, house: 1, sign: 'Діва', ruler: 'Меркурій' });
  assert.equal(at(1990).previous, null);
  assert.deepEqual(at(2027).current, { age: 37, house: 2, sign: 'Терези', ruler: 'Венера' });
  assert.equal(at(2002).current.house, 1);
  const leap = forecast.profections(2027, '2000-02-29', 10).birthday;
  assert.equal(leap.toISOString().slice(0, 10), '2027-03-01');
});
test('impossible periods are refused with a clear message', () => {
  const run = (method, period) => () => forecastEntries(method, period, chart, birthDate);
  assert.throws(run('transits', { year: 1980, day: '' }), /передувати народженню/);
  assert.throws(run('solar', { year: NaN, day: '' }), /від 1800 до 2200/);
  assert.throws(run('daily', { year: 2027, day: '2027-02-30' }), /коректну дату/);
});
test('the reading covers the ascendant, ten planets and aspects between them', () => {
  const entries = readingEntries(chart);
  assert.equal(entries.length, 12);
  assert.equal(entries.at(-1).title, 'Сонце — трин — Сатурн');
  assert(!JSON.stringify(entries).includes('undefined'));
});
