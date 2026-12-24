import test from 'node:test';
import assert from 'node:assert/strict';
import { source, ts } from './helpers.mjs';

async function load(file, replacements) {
  let code = ts.transpileModule(await source('features/planetary-calendar/domain/' + file), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText;
  for (const [from, to] of Object.entries(replacements))
    code = code.replace(`'${from}'`, `'${to}'`);
  const url = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
  return { url, module: await import(url) };
}
const astro = await load('astro.ts', {
  'astronomy-engine': import.meta.resolve('astronomy-engine'),
  suncalc: import.meta.resolve('suncalc'),
});
const { planetaryDay, positions, moonInfo, degreeText, fromLocal } = astro.module;
const { signPeriods, degreeCrossings } = (await load('search.ts', { './astro': astro.url })).module;
const kyiv = { name: 'Київ', lat: 50.4501, lon: 30.5234, tz: 'Europe/Kyiv' };
const at = (value) => fromLocal(value, 'Europe/Kyiv');

test('before sunrise the previous planetary day still contains the current hour', () => {
  const moment = at('2026-12-25T03:00');
  const day = planetaryDay(moment, kyiv);
  assert.equal(day.ruler, 'Jupiter'); // Thursday, 24 December
  const current = day.hours.filter((h) => moment >= h.start && moment < h.end);
  assert.equal(current.length, 1);
  assert.equal(current[0].ruler, 'Saturn');
  assert.ok(current[0].night);
});

test('polar night gives no planetary hours instead of stale ones', () => {
  const tromso = { name: 'Тромсе', lat: 69.6492, lon: 18.9553, tz: 'Europe/Oslo' };
  assert.equal(planetaryDay(new Date('2026-12-24T12:00:00Z'), tromso), null);
});

test('the start of a sign period is already inside that sign', async () => {
  const [first] = await signPeriods('Venus', 11, new Date('2027-01-01T00:00:00Z'), 1);
  const venus = positions(first.start).find((p) => p.id === 'Venus');
  assert.equal(venus.sign, 11);
  assert.equal(degreeText(venus.degree), '0.00°');
  assert.equal(degreeText(29.9999), '29.99°');
});

test('exact degree crossings land on the degree, retrograde passes included', async () => {
  const hits = await degreeCrossings('Mercury', 20, new Date('2024-03-01T00:00:00Z'), 1);
  assert.ok(hits.length >= 3, String(hits.length));
  for (const hit of hits)
    assert.ok(Math.abs(positions(hit).find((p) => p.id === 'Mercury').lon - 20) < 0.01);
});

test('a full moon is named only on the day it happens', () => {
  const names = ['23', '24', '25'].map(
    (d) => moonInfo(at(`2026-12-${d}T12:00`), 'Europe/Kyiv').name,
  );
  assert.deepEqual(names, ['Зростаючий опуклий Місяць', 'Повня', 'Спадний опуклий Місяць']);
});
