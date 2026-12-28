import { degreeText as decimalDegree, planet, signs } from '../../planetary-calendar/domain/astro';
import {
  aspectVoices,
  houseVoices,
  planetThemes,
  signVoices,
  transitVoices,
  yearThemes,
} from '../data/voice.data';
import type { Chart } from '../natal-engine';
import {
  NatalPoint,
  Profection,
  Transit,
  dailyTransits,
  natalPoints,
  profections,
  solarReturn,
  yearlyTransits,
} from './forecast';

/** One block of a reading or a forecast, ready to be shown. */
export type Entry = { title: string; note?: string; paragraphs: string[] };
export type ForecastMethod = 'transits' | 'daily' | 'solar' | 'profections';
export type Birth = { date: string; time: string; place: string; timezone: string };

const YEARLY_LIMIT = 150;
const DAILY_LIMIT = 8;
const signAt = (longitude: number) => signs[Math.floor(longitude / 30) % 12].label;
const degreeAt = (longitude: number) => decimalDegree(longitude % 30);
const dateText = (date: Date) =>
  new Intl.DateTimeFormat('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);

/** Symbolic reading of the ascendant, the ten planets and the twelve closest aspects. */
export function readingEntries(chart: Chart): Entry[] {
  const points = natalPoints(chart);
  const point = (name: string) => points.find(({ label }) => label === name);
  const ascendant = Math.floor(chart.asc / 30) % 12;
  return [
    {
      title: `Асцендент у знаку «${signs[ascendant].label}»`,
      paragraphs: [
        'Так ви можете справляти перше враження та входити в нові обставини. ' +
          signVoices[ascendant],
        `Асцендент: ${degreeAt(chart.asc)}. Це астрологічний символ зовнішнього прояву, а не остаточний вирок вашому характеру.`,
      ],
    },
    ...points.map((p): Entry => {
      const sign = Math.floor(p.longitude / 30) % 12;
      const retrograde = chart.bodies.find(({ name }) => name === p.label)!.retrograde;
      return {
        title: `${p.label} у знаку «${signs[sign].label}» · ${p.house}-й дім`,
        paragraphs: [
          `У традиційній астрології ${p.label} пов’язують із такими темами: ${planetThemes[p.id]}. ${signVoices[sign]}`,
          `Сцена, на якій це може проявлятися, — ${p.house}-й дім: ${houseVoices[p.house - 1]}.`,
          (retrograde
            ? 'Планета ретроградна: її символічні теми іноді тлумачать як більш внутрішні або такі, що потребують переосмислення.'
            : 'Планета рухається прямо: її теми традиційно трактують як більш відкриті до зовнішнього прояву.') +
            ` Положення: ${degreeAt(p.longitude)}.`,
        ],
      };
    }),
    ...chart.aspects
      .flatMap((aspect) => {
        const a = point(aspect.a);
        const b = point(aspect.b);
        return a && b ? [{ a, b, name: aspect.name, orb: aspect.orb }] : [];
      })
      .slice(0, 12)
      .map(
        ({ a, b, name, orb }): Entry => ({
          title: `${a.label} — ${name.toLowerCase()} — ${b.label}`,
          paragraphs: [
            `${aspectVoices[name].opening} Тут зустрічаються ${planetThemes[a.id]} та ${planetThemes[b.id]}.`,
            `${aspectVoices[name].closing} Орбіс: ${orb.toFixed(2)}°.`,
          ],
        }),
      ),
  ];
}

function transitEntry({ date, body, target, aspect, delta }: Transit): Entry {
  const moving = transitVoices[body];
  const natal = transitVoices[target.id];
  return {
    title: `${dateText(date)} · ${planet(body).label} — ${aspect.toLowerCase()} — ${target.label}`,
    note:
      `${aspect} · ${target.house}-й натальний дім · іронічне тлумачення` +
      (delta === undefined ? '' : ` · відхилення від точного аспекту ${delta.toFixed(2)}°`),
    paragraphs: [
      `${aspectVoices[aspect].opening} ${moving.line}`,
      `Особливу увагу традиційна астрологія приділяє ${target.house}-му дому: це ${houseVoices[target.house - 1]}.`,
      `Утім, я не позбавлятиму вас заслуженої похвали. ${moving.gift} ${natal.gift}`,
      `Є лише одна дрібниця, про яку було б неввічливо промовчати. ${moving.sting} ${natal.sting}`,
      aspectVoices[aspect].closing,
    ],
  };
}

export function forecastEntries(
  method: ForecastMethod,
  period: { year: number; day: string },
  chart: Chart,
  birthDate: string,
): Entry[] {
  const points = natalPoints(chart);
  if (method === 'daily') return dailyEntries(period.day, points);
  const { year } = period;
  if (!Number.isInteger(year) || year < 1800 || year > 2200)
    throw Error('Вкажіть рік від 1800 до 2200.');
  if (year < Number(birthDate.slice(0, 4)))
    throw Error('Рік прогнозу не може передувати народженню.');
  if (method === 'solar') return solarEntries(year, birthDate, points);
  if (method === 'profections') return profectionEntries(year, birthDate, chart.asc);
  return yearlyEntries(year, points);
}

function yearlyEntries(year: number, points: NatalPoint[]): Entry[] {
  const found = yearlyTransits(year, points);
  return [
    {
      title: `Точні транзити за ${year} рік: ${found.length}`,
      paragraphs: [
        'Повільні планети (Юпітер–Плутон) до натальних Сонця, Місяця, Меркурія, Венери, Марса, Юпітера та Сатурна. Дати в UTC.',
        ...(found.length > YEARLY_LIMIT ? [`Показано перші ${YEARLY_LIMIT}.`] : []),
      ],
    },
    ...found.slice(0, YEARLY_LIMIT).map(transitEntry),
  ];
}
function dailyEntries(day: string, points: NatalPoint[]): Entry[] {
  const found = dailyTransits(day, points);
  const counted =
    found.length > DAILY_LIMIT
      ? [`Показано ${DAILY_LIMIT} найточніших аспектів із ${found.length}.`]
      : [];
  return [
    {
      title: 'Астрологічна картина на ' + dateText(new Date(day + 'T12:00:00Z')),
      paragraphs: found.length
        ? [
            'Аспекти, активні опівдні за UTC, від найбільш точних. Це символічна інтерпретація дня, а не гарантія конкретних подій.',
            ...counted,
          ]
        : ['Виразних аспектів не знайдено. Спробуйте іншу дату або річний прогноз.'],
    },
    ...found.slice(0, DAILY_LIMIT).map(transitEntry),
  ];
}
function solarEntries(year: number, birthDate: string, points: NatalPoint[]): Entry[] {
  const { date, sun, positions } = solarReturn(year, birthDate, points);
  return [
    {
      title: 'Соляр: ' + dateText(date),
      paragraphs: [
        `Точний момент повернення Сонця: ${date.toISOString().replace('T', ' ').slice(0, 16)} UTC.`,
        `Сонце повертається до положення ${signAt(sun)} ${degreeAt(sun)}.`,
      ],
    },
    {
      title: 'Планети на момент соляра',
      note: 'Для побудови домів соляра потрібне місце перебування на момент повернення Сонця.',
      paragraphs: positions.map(
        (p) => `${p.symbol} ${p.label}: ${signs[p.sign].label} ${decimalDegree(p.degree)}`,
      ),
    },
  ];
}
function profectionEntries(year: number, birthDate: string, ascendant: number): Entry[] {
  const { birthday, current, previous } = profections(year, birthDate, ascendant);
  const entry = (when: string, p: Profection): Entry => ({
    title: `${when}: ${p.house}-й дім — ${p.sign}`,
    paragraphs: [
      `Вік: ${p.age}. Тема: ${yearThemes[p.house - 1]}. Традиційний управитель: ${p.ruler}.`,
    ],
  });
  return [
    entry(`Після дня народження у ${year} році`, current),
    ...(previous ? [entry('До дня народження', previous)] : []),
    {
      title: 'Зміна профекції: ' + dateText(birthday),
      paragraphs: ['У день народження починається наступний річний цикл.'],
    },
  ];
}
