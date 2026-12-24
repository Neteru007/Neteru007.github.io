import { EGYPTIAN_WORDS } from './data/egyptian';

export interface EgyptianWord {
  group: string;
  tla: number;
  /** Ukrainian forms separated by spaces; the first one is the headword. */
  forms: string;
  signs: string;
  translit: string;
  role?: 'adj' | 'func';
  /** Plural and dual variants are not listed as separate words. */
  plural?: boolean;
  note?: string;
}

export interface Piece {
  source: string;
  kind: 'word' | 'sound' | 'number' | 'skip';
  signs: string;
  translit: string;
  meaning: string;
  note: string;
  also: string[];
  role?: 'adj' | 'func' | 'noun';
}

export const headword = (word: EgyptianWord) => word.forms.split(' ')[0];

const normalize = (text: string) => text.toLowerCase().replace(/[’ʼ`´‘]/g, "'");

const DICTIONARY = new Map<string, EgyptianWord[]>();
for (const word of EGYPTIAN_WORDS)
  for (const form of word.forms.split(' '))
    DICTIONARY.set(form, [...(DICTIONARY.get(form) ?? []), word]);

/** Egyptian says "house=my": possessives are endings written after the noun. */
const POSSESSIVES: [RegExp, string, string][] = [
  [/^(мій|моя|моє|мої|мого|моєї|моєму|моїй|моїм|мою|моїх)$/, '𓀀', '=j'],
  [/^(твій|твоя|твоє|твої|твого|твоєї|твоєму|твоїй|твоїм|твою|твоїх)$/, '𓎡', '=k'],
  [/^його$/, '𓆑', '=f'],
  [/^її$/, '𓋴', '=s'],
  [/^(наш|наша|наше|наші|нашого|нашої|нашому|нашій|нашим|нашу|наших)$/, '𓈖𓏥', '=n'],
  [/^(ваш|ваша|ваше|ваші|вашого|вашої|вашому|вашій|вашим|вашу|ваших)$/, '𓍿𓈖𓏥', '=ṯn'],
  [/^(їх|їхній|їхня|їхнє|їхні|їхнього|їхньої|їхню|їхніх)$/, '𓋴𓈖𓏥', '=sn'],
];

/** Ukrainian words that have no counterpart this dictionary can write. */
const UNSUPPORTED = new Set(
  (
    'є це то а але чи що як бо ж же б би ти ви він вона воно вони ми мене тебе нас вас ' +
    'мені тобі йому їй нам вам їм себе собі свій своя своє свої цей ця ці той та-то дуже ще вже ' +
    'подруга подруги тут там буду будеш буде був була було були за по від без під над про при'
  ).split(' '),
);

/** The one-consonant signs; vowels follow the custom used for foreign names. */
const SOUNDS: Record<string, [string, string]> = {
  а: ['𓄿', 'ꜣ'],
  б: ['𓃀', 'b'],
  в: ['𓅱', 'w'],
  г: ['𓉔', 'h'],
  ґ: ['𓎼', 'g'],
  д: ['𓂧', 'd'],
  е: ['𓇋', 'j'],
  є: ['𓇌', 'y'],
  ж: ['𓈙', 'š'],
  з: ['𓊃', 'z'],
  и: ['𓇋', 'j'],
  і: ['𓇋', 'j'],
  ї: ['𓇌', 'y'],
  й: ['𓇌', 'y'],
  к: ['𓎡', 'k'],
  л: ['𓃭', 'l'],
  м: ['𓅓', 'm'],
  н: ['𓈖', 'n'],
  о: ['𓅱', 'w'],
  п: ['𓊪', 'p'],
  р: ['𓂋', 'r'],
  с: ['𓋴', 's'],
  т: ['𓏏', 't'],
  у: ['𓅱', 'w'],
  ф: ['𓆑', 'f'],
  х: ['𓐍', 'ḫ'],
  ц: ['𓏏𓋴', 'ts'],
  ч: ['𓍿', 'ṯ'],
  ш: ['𓈙', 'š'],
  щ: ['𓈙𓍿', 'šṯ'],
  ю: ['𓇌𓅱', 'yw'],
  я: ['𓇌𓄿', 'yꜣ'],
};

function bySound(source: string): Piece {
  const letters = [...normalize(source)].map((letter) => SOUNDS[letter]).filter(Boolean);
  if (!letters.length) return skip(source, 'Ці символи не вмію записувати.');
  return {
    source,
    kind: 'sound',
    signs: letters.map(([sign]) => sign).join(''),
    translit: letters.map(([, latin]) => latin).join(''),
    meaning: 'записано за звуками',
    note: 'Слова немає в словнику: це не переклад, а лише його звучання. Так підходить для імен; єгипетські слова мали власні написання.',
    also: [],
  };
}

function skip(source: string, note: string): Piece {
  return { source, kind: 'skip', signs: '', translit: '', meaning: '', note, also: [] };
}

/** Egyptian numerals: each power of ten has its own sign, repeated as needed. */
const NUMERALS = ['𓏺', '𓎆', '𓍢', '𓆼', '𓂭', '𓆐', '𓁨'];

function number(source: string): Piece {
  const value = Number(source);
  if (value < 1 || value > 9_999_999)
    return skip(source, 'Єгиптяни записували числа від 1; тут — до 9 999 999.');
  const digits = [...String(value)].reverse();
  const signs = digits.map((digit, power) => NUMERALS[power].repeat(Number(digit))).reverse();
  return {
    source,
    kind: 'number',
    signs: signs.join(''),
    translit: '',
    meaning: 'число ' + value,
    note: '',
    also: [],
  };
}

/** Egyptians introduced themselves with "I am …", not "they call me …". */
function introduction(source: string): Piece {
  return {
    ...lookup('я'),
    source,
    meaning: 'я —',
    note: 'Єгиптяни представлялися так: «я — (ім’я)».',
    role: undefined,
  };
}

function lookup(source: string): Piece {
  const key = normalize(source);
  if (/^мене\s+зв/.test(key)) return introduction(source);
  let found = DICTIONARY.get(key);
  if (!found) return UNSUPPORTED.has(key) ? skip(source, noteFor(key)) : bySound(source);
  // A capital letter suggests the god rather than the common word: "Птах", not "птах".
  const capital = source !== source.toLowerCase();
  const rank = (word: EgyptianWord) => Number((word.group === 'Боги') !== capital);
  found = [...found].sort((a, b) => rank(a) - rank(b));
  const [word, ...rest] = found;
  return {
    source,
    kind: 'word',
    signs: word.signs,
    translit: word.translit,
    meaning: word.group === 'Службові' ? source : headword(word),
    note: word.note ?? '',
    also: rest.map(
      (other) => `${other.signs} ${other.translit} — ${other.note || headword(other)}`,
    ),
    role: word.role ?? 'noun',
  };
}

function noteFor(key: string): string {
  return ['є', 'це'].includes(key)
    ? 'У єгипетській тут зазвичай нічого не пишуть.'
    : 'Цього слова перекладач поки не вміє передати.';
}

export function translate(text: string): Piece[] {
  const tokens = text.match(/мене\s+зв(?:уть|ати)|\d+|\p{L}+(?:['’ʼ‘-]\p{L}+)*/giu) ?? [];
  const pieces: (Piece | { possessive: [string, string]; source: string })[] = tokens.map(
    (token) => {
      if (/^\d+$/.test(token)) return number(token);
      const possessive = POSSESSIVES.find(([pattern]) => pattern.test(normalize(token)));
      return possessive
        ? { possessive: [possessive[1], possessive[2]], source: token }
        : lookup(token);
    },
  );

  // Possessives join the next noun ("мій дім"), otherwise the previous one ("мати моя").
  const isNoun = (item: (typeof pieces)[number] | undefined): item is Piece =>
    !!item && 'kind' in item && item.role === 'noun';
  for (let i = 0; i < pieces.length; i++) {
    const item = pieces[i];
    if (!('possessive' in item)) continue;
    let target: Piece | undefined;
    for (let j = i + 1; j < pieces.length && !target; j++) {
      const next = pieces[j];
      if (isNoun(next)) target = next;
      else if ((next as Partial<Piece>).role !== 'adj') break;
    }
    const previous = pieces[i - 1];
    if (!target && isNoun(previous)) target = previous;
    if (!target) {
      pieces[i] = skip(item.source, 'Напишіть поруч іменник зі словника, наприклад «мій дім».');
      continue;
    }
    target.signs += item.possessive[0];
    target.translit += item.possessive[1];
    target.meaning += ` (${item.source.toLowerCase()})`;
    pieces.splice(i--, 1);
  }

  // Adjectives follow their noun in Egyptian: "добрий день" is written "день добрий".
  const result = pieces as Piece[];
  for (let i = result.length - 2; i >= 0; i--)
    if (result[i].role === 'adj' && result[i + 1].role === 'noun')
      [result[i], result[i + 1]] = [result[i + 1], result[i]];
  return result;
}
