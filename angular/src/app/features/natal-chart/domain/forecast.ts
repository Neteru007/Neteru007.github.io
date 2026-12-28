import * as Astronomy from 'astronomy-engine';
import {
  BodyId,
  longitude,
  planet,
  planets,
  positions,
  signs,
  wrap,
} from '../../planetary-calendar/domain/astro';
import type { Chart } from '../natal-engine';

/** A natal planet as the forecasts need it; the lunar node and Lilith take no part in them. */
export type NatalPoint = { id: BodyId; label: string; longitude: number; house: number };
export type AspectType = { name: string; angle: number; orb: number };
export type Transit = {
  date: Date;
  body: BodyId;
  target: NatalPoint;
  aspect: string;
  /** Distance from the exact aspect in degrees; absent when the date itself is exact. */
  delta?: number;
};

export const aspectTypes: readonly AspectType[] = [
  { name: 'З’єднання', angle: 0, orb: 6 },
  { name: 'Секстиль', angle: 60, orb: 4 },
  { name: 'Квадрат', angle: 90, orb: 6 },
  { name: 'Трин', angle: 120, orb: 6 },
  { name: 'Опозиція', angle: 180, orb: 6 },
];
const DAY = 86400000;
const SLOW: readonly BodyId[] = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
const TARGETS: readonly BodyId[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
const signed = (x: number) => wrap(x + 180) - 180;

export function natalPoints(chart: Chart): NatalPoint[] {
  return planets.flatMap(({ id, label }) => {
    const body = chart.bodies.find(({ name }) => name === label);
    return body ? [{ id, label, longitude: body.longitude, house: body.house }] : [];
  });
}
const targetsOf = (points: readonly NatalPoint[]) => points.filter((p) => TARGETS.includes(p.id));

/** Aspects in force at noon UTC of one day, the most exact first. */
export function dailyTransits(day: string, points: readonly NatalPoint[]): Transit[] {
  const date = new Date(day + 'T12:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== day)
    throw Error('Виберіть коректну дату.');
  return planets
    .flatMap(({ id: body }) => {
      const now = longitude(body, date);
      return targetsOf(points).flatMap((target): Transit[] => {
        const separation = Math.abs(signed(now - target.longitude));
        const type = aspectTypes.find(
          ({ angle, orb }) =>
            Math.abs(separation - angle) <= Math.min(orb, body === 'Moon' ? 3 : 2.5),
        );
        return type
          ? [{ date, body, target, aspect: type.name, delta: Math.abs(separation - type.angle) }]
          : [];
      });
    })
    .sort((a, b) => a.delta! - b.delta!);
}

/** Exact aspects of the slow planets during one calendar year, UTC. */
export function yearlyTransits(year: number, points: readonly NatalPoint[]): Transit[] {
  const start = Date.UTC(year, 0, 1);
  const days = (Date.UTC(year + 1, 0, 1) - start) / DAY;
  const found: Transit[] = [];
  for (const body of SLOW) {
    // One sample a day is enough: none of these planets moves more than about 0.25° daily.
    const track = Array.from({ length: days + 1 }, (_, i) =>
      longitude(body, new Date(start + i * DAY)),
    );
    for (const target of targetsOf(points))
      for (const type of aspectTypes)
        for (const side of type.angle % 180 ? [type.angle, -type.angle] : [type.angle])
          for (const time of crossings(body, track, start, target.longitude + side))
            found.push({ date: new Date(time), body, target, aspect: type.name });
  }
  return found.sort((a, b) => +a.date - +b.date);
}
function crossings(body: BodyId, track: number[], start: number, goal: number): number[] {
  const hits: number[] = [];
  for (let i = 1; i < track.length; i++) {
    const before = signed(track[i - 1] - goal);
    const after = signed(track[i] - goal);
    if (Math.abs(after - before) > 90 || before < 0 === after < 0) continue;
    let low = start + (i - 1) * DAY;
    let high = low + DAY;
    for (let step = 0; step < 24; step++) {
      const middle = (low + high) / 2;
      if (signed(longitude(body, new Date(middle)) - goal) < 0 === before < 0) low = middle;
      else high = middle;
    }
    hits.push((low + high) / 2);
  }
  return hits;
}

/** The birthday in a given year; 29 February becomes 1 March in common years. */
function anniversary(birthDate: string, year: number): Date {
  const [, month, day] = birthDate.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}

/** The moment when the Sun returns to its natal longitude, with the planets at that moment. */
export function solarReturn(year: number, birthDate: string, points: readonly NatalPoint[]) {
  const sun = points.find(({ id }) => id === 'Sun')!;
  const from = new Date(anniversary(birthDate, year).getTime() - 5 * DAY);
  const found = Astronomy.SearchSunLongitude(sun.longitude, from, 10);
  if (!found) throw Error('Не вдалося знайти момент соляра.');
  return { date: found.date, sun: sun.longitude, positions: positions(found.date) };
}

const RULERS: readonly BodyId[] = [
  'Mars',
  'Venus',
  'Mercury',
  'Moon',
  'Sun',
  'Mercury',
  'Venus',
  'Mars',
  'Jupiter',
  'Saturn',
  'Saturn',
  'Jupiter',
];
export type Profection = { age: number; house: number; sign: string; ruler: string };
/** Annual profections by whole signs from the ascendant, with the traditional rulers. */
export function profections(year: number, birthDate: string, ascendant: number) {
  const age = year - Number(birthDate.slice(0, 4));
  const at = (years: number): Profection => {
    const sign = (Math.floor(ascendant / 30) + years) % 12;
    return {
      age: years,
      house: (years % 12) + 1,
      sign: signs[sign].label,
      ruler: planet(RULERS[sign]).label,
    };
  };
  return {
    birthday: anniversary(birthDate, year),
    current: at(age),
    previous: age > 0 ? at(age - 1) : null,
  };
}
