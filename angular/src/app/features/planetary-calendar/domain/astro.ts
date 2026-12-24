import * as Astronomy from 'astronomy-engine';
import * as SunCalc from 'suncalc';

export type Location = { name: string; lat: number; lon: number; tz: string };
export type BodyId = (typeof planets)[number]['id'];
export type Position = {
  id: BodyId;
  label: string;
  symbol: string;
  lon: number;
  sign: number;
  degree: number;
  retro: boolean;
};
export type Aspect = { a: Position; b: Position; label: string; symbol: string; orb: number };
export type Hour = { index: number; ruler: BodyId; start: Date; end: Date; night: boolean };
export type PlanetaryDay = { ruler: BodyId; sunrise: Date; sunset: Date; hours: Hour[] };

// U+FE0E keeps phones from drawing the glyphs as emoji.
export const planets = [
  { id: 'Sun', label: 'Сонце', symbol: '☉\uFE0E' },
  { id: 'Moon', label: 'Місяць', symbol: '☽\uFE0E' },
  { id: 'Mercury', label: 'Меркурій', symbol: '☿\uFE0E' },
  { id: 'Venus', label: 'Венера', symbol: '♀\uFE0E' },
  { id: 'Mars', label: 'Марс', symbol: '♂\uFE0E' },
  { id: 'Jupiter', label: 'Юпітер', symbol: '♃\uFE0E' },
  { id: 'Saturn', label: 'Сатурн', symbol: '♄\uFE0E' },
  { id: 'Uranus', label: 'Уран', symbol: '♅\uFE0E' },
  { id: 'Neptune', label: 'Нептун', symbol: '♆\uFE0E' },
  { id: 'Pluto', label: 'Плутон', symbol: '♇\uFE0E' },
] as const;
export const signs =
  'Овен Телець Близнюки Рак Лев Діва Терези Скорпіон Стрілець Козоріг Водолій Риби'
    .split(' ')
    .map((label, i) => ({ label, symbol: String.fromCharCode(0x2648 + i) + '\uFE0E' }));
const chaldean: BodyId[] = ['Saturn', 'Jupiter', 'Mars', 'Sun', 'Venus', 'Mercury', 'Moon'];
// Sunday first, like Date.getUTCDay().
const dayRulers: BodyId[] = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];

export const planet = (id: BodyId) => planets.find((p) => p.id === id)!;
export const wrap = (x: number) => ((x % 360) + 360) % 360;
const signed = (x: number) => wrap(x + 180) - 180;
/** Truncated, so 29.999° never reads as "30.00°". */
export const degreeText = (degree: number) => (Math.floor(degree * 100) / 100).toFixed(2) + '°';

export function localParts(date: Date, tz: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    time: `${get('hour')}:${get('minute')}`,
  };
}
export function localInput(date: Date, tz: string) {
  const p = localParts(date, tz);
  return `${p.date}T${p.time}`;
}
/** "YYYY-MM-DDTHH:mm" in the given zone to an instant. */
export function fromLocal(value: string, tz: string): Date {
  const target = Date.parse(value + ':00Z');
  if (!Number.isFinite(target)) return new Date(NaN);
  let guess = target;
  for (let i = 0; i < 4; i++)
    guess += target - Date.parse(localInput(new Date(guess), tz) + ':00Z');
  return new Date(guess);
}
export function addDays(date: string, days: number) {
  return new Date(Date.parse(date + 'T00:00:00Z') + days * 86400000).toISOString().slice(0, 10);
}

export function longitude(body: BodyId, date: Date): number {
  return wrap(Astronomy.Ecliptic(Astronomy.GeoVector(body as Astronomy.Body, date, true)).elon);
}
export function positions(date: Date): Position[] {
  const hour = 3600000;
  return planets.map(({ id, label, symbol }) => {
    const lon = longitude(id, date);
    const motion = signed(
      longitude(id, new Date(date.getTime() + hour)) -
        longitude(id, new Date(date.getTime() - hour)),
    );
    return {
      id,
      label,
      symbol,
      lon,
      sign: Math.floor(lon / 30),
      degree: lon % 30,
      retro: motion < 0,
    };
  });
}
const aspectTypes = [
  { label: 'З’єднання', symbol: '☌', angle: 0, orb: 6 },
  { label: 'Секстиль', symbol: '⚹', angle: 60, orb: 4 },
  { label: 'Квадрат', symbol: '□', angle: 90, orb: 6 },
  { label: 'Трин', symbol: '△', angle: 120, orb: 6 },
  { label: 'Опозиція', symbol: '☍', angle: 180, orb: 6 },
];
export function aspects(list: Position[]): Aspect[] {
  const found: Aspect[] = [];
  for (let i = 0; i < list.length; i++)
    for (let j = i + 1; j < list.length; j++) {
      const separation = Math.abs(signed(list[i].lon - list[j].lon));
      for (const type of aspectTypes) {
        const orb = Math.abs(separation - type.angle);
        if (orb <= type.orb)
          found.push({ a: list[i], b: list[j], label: type.label, symbol: type.symbol, orb });
      }
    }
  return found.sort((a, b) => a.orb - b.orb);
}

/** The 24 hours running from this civil date's sunrise to the next one. */
function cycle(date: string, loc: Location): (PlanetaryDay & { end: Date }) | null {
  const times = (d: string) => SunCalc.getTimes(fromLocal(d + 'T12:00', loc.tz), loc.lat, loc.lon);
  const { sunrise, sunset } = times(date);
  const next = times(addDays(date, 1)).sunrise;
  if (!sunrise || !sunset || !next) return null;
  const weekday = new Date(date + 'T00:00:00Z').getUTCDay();
  const first = chaldean.indexOf(dayRulers[weekday]);
  const hours = Array.from({ length: 24 }, (_, i): Hour => {
    const night = i >= 12;
    const from = night ? sunset.getTime() : sunrise.getTime();
    const step = ((night ? next : sunset).getTime() - from) / 12;
    const n = i % 12;
    return {
      index: i + 1,
      ruler: chaldean[(first + i) % 7],
      start: new Date(from + step * n),
      end: new Date(from + step * (n + 1)),
      night,
    };
  });
  return { ruler: dayRulers[weekday], sunrise, sunset, hours, end: next };
}
/** Before sunrise the previous date's planetary day is still running. Null near the poles. */
export function planetaryDay(at: Date, loc: Location): PlanetaryDay | null {
  const date = localParts(at, loc.tz).date;
  const today = cycle(date, loc);
  if (!today) return null;
  if (at < today.sunrise) return cycle(addDays(date, -1), loc);
  return at >= today.end ? cycle(addDays(date, 1), loc) : today;
}

const phaseNames = ['Молодик', 'Перша чверть', 'Повня', 'Остання чверть'];
const betweenNames = [
  'Зростаючий серп',
  'Зростаючий опуклий Місяць',
  'Спадний опуклий Місяць',
  'Спадний серп',
];
/** A principal phase is named only on the local day when it happens. */
export function moonInfo(at: Date, tz: string) {
  const date = localParts(at, tz).date;
  const start = fromLocal(date + 'T00:00', tz);
  const days = (fromLocal(addDays(date, 1) + 'T00:00', tz).getTime() - start.getTime()) / 86400000;
  const quarter = [0, 90, 180, 270].findIndex((angle) =>
    Astronomy.SearchMoonPhase(angle, start, days),
  );
  const elongation = Astronomy.MoonPhase(at);
  const light = SunCalc.getMoonIllumination(at);
  const lastNew = Astronomy.SearchMoonPhase(0, at, -40);
  const index = quarter >= 0 ? quarter * 2 : Math.floor(elongation / 90) * 2 + 1;
  return {
    name: quarter >= 0 ? phaseNames[quarter] : betweenNames[Math.floor(elongation / 90)],
    emoji: ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'][index],
    lit: (light.fraction * 100).toFixed(1) + '%',
    age: lastNew ? ((at.getTime() - lastNew.date.getTime()) / 86400000).toFixed(1) + ' доби' : '—',
    waxing: elongation < 180,
    nextFull: Astronomy.SearchMoonPhase(180, at, 40)?.date ?? null,
    nextNew: Astronomy.SearchMoonPhase(0, at, 40)?.date ?? null,
  };
}
