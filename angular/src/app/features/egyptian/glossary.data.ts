/**
 * Shared glossary of Egyptian concepts: the single source of agreed terms. The library lists it,
 * and the translator takes signs, transliteration and lemma from it through `agreed()`.
 * Signs are the most frequent spelling of the lemma in the AED-TEI corpus unless noted.
 * Lemma identifiers come from the AED word list; unknown values are left out, never guessed.
 */
export type TermId =
  | 'netjer'
  | 'netjeru'
  | 'heka'
  | 'ka'
  | 'ba'
  | 'akh'
  | 'maat'
  | 'ankh'
  | 'djed'
  | 'was'
  | 'ren'
  | 'shut'
  | 'ib';

export interface GlossaryTerm {
  id: TermId;
  translit: string;
  uk: string;
  hieroglyphs: string;
  meaning: string;
  alternatives: readonly string[];
  category: string;
  source: string;
  tlaLemmaId?: string;
  notes?: string;
}

const CORPUS = 'AED-TEI, найчастіше написання леми';
const BY_NETERU = 'Написання виправила Neteru';

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: 'netjer',
    translit: 'nṯr',
    uk: 'нетер',
    hieroglyphs: '𓊹',
    meaning: 'бог, божество',
    alternatives: [],
    category: 'іменник, чол. р.',
    source: BY_NETERU,
    tlaLemmaId: '90260',
    notes: 'Один прапорець; часто з соколом 𓊹𓅆.',
  },
  {
    id: 'netjeru',
    translit: 'nṯr.w',
    uk: 'нетеру',
    hieroglyphs: '𓊹𓊹𓊹',
    meaning: 'боги, божества',
    alternatives: [],
    category: 'іменник, множина',
    source: BY_NETERU,
    tlaLemmaId: '90260',
    notes: 'Прапорець пишуть тричі.',
  },
  {
    id: 'heka',
    translit: 'ḥkꜣ',
    uk: 'Хека',
    hieroglyphs: '',
    meaning: 'магічна сила; бог магії',
    alternatives: ['чари'],
    category: 'іменник / власне ім’я',
    source: 'Потребує перевірки',
    notes: 'Знаки й ідентифікатор леми іменника ще не підтверджені.',
  },
  {
    id: 'ka',
    translit: 'kꜣ',
    uk: 'Ка',
    hieroglyphs: '𓂓𓏤',
    meaning: 'життєва сила, двійник',
    alternatives: ['дух'],
    category: 'іменник, чол. р.',
    source: CORPUS,
    tlaLemmaId: '162870',
    notes: 'Не плутати з омонімом kꜣ «бик».',
  },
  {
    id: 'ba',
    translit: 'bꜣ',
    uk: 'Ба',
    hieroglyphs: '𓅡𓏤𓏱',
    meaning: 'душа як прояв особистості',
    alternatives: [],
    category: 'іменник, чол. р.',
    source: CORPUS,
    tlaLemmaId: '52840',
  },
  {
    id: 'akh',
    translit: 'ꜣḫ',
    uk: 'Ах',
    hieroglyphs: '𓅜𓐍',
    meaning: 'просвітлений дух померлого',
    alternatives: ['дієслово: бути дієвим, преображеним'],
    category: 'іменник, чол. р.',
    source: CORPUS,
    tlaLemmaId: '203',
  },
  {
    id: 'maat',
    translit: 'mꜣꜥ.t',
    uk: 'Маат',
    hieroglyphs: '𓌳𓐙𓂝𓏏𓏯𓏛',
    meaning: 'правда, справедливість, порядок',
    alternatives: ['богиня Маат (власне ім’я)'],
    category: 'іменник, жін. р. / власне ім’я',
    source: CORPUS,
    tlaLemmaId: '66620',
  },
  {
    id: 'ankh',
    translit: 'ꜥnḫ',
    uk: 'Анх',
    hieroglyphs: '𓋹',
    meaning: 'життя',
    alternatives: ['дієслово: жити'],
    category: 'іменник, чол. р.',
    source: CORPUS,
    tlaLemmaId: '38540',
  },
  {
    id: 'djed',
    translit: 'ḏd',
    uk: 'Джед',
    hieroglyphs: '𓊽',
    meaning: 'стійкість, тривкість',
    alternatives: ['стовп джед'],
    category: 'іменник, чол. р.',
    source: CORPUS,
    tlaLemmaId: '400140',
    notes: 'Не плутати з дієсловом ḏd «казати».',
  },
  {
    id: 'was',
    translit: 'wꜣs',
    uk: 'Уас',
    hieroglyphs: '𓌀',
    meaning: 'влада, добробут',
    alternatives: ['скіпетр уас'],
    category: 'іменник, чол. р.',
    source: CORPUS,
    tlaLemmaId: '43300',
  },
  {
    id: 'ren',
    translit: 'rn',
    uk: 'Рен',
    hieroglyphs: '𓂋𓈖',
    meaning: 'ім’я',
    alternatives: [],
    category: 'іменник, чол. р.',
    source: CORPUS,
    tlaLemmaId: '94700',
  },
  {
    id: 'shut',
    translit: 'šw.t',
    uk: 'Шут',
    hieroglyphs: '𓋼𓏏𓏤𓏱',
    meaning: 'тінь',
    alternatives: [],
    category: 'іменник, жін. р.',
    source: CORPUS,
    tlaLemmaId: '152880',
    notes: 'Є омоніми šw.t «перо» та «бік».',
  },
  {
    id: 'ib',
    translit: 'jb',
    uk: 'Іб',
    hieroglyphs: '𓄣𓏤',
    meaning: 'серце як осереддя розуму й волі',
    alternatives: ['розум', 'бажання'],
    category: 'іменник, чол. р.',
    source: CORPUS,
    tlaLemmaId: '23290',
  },
];

/** The agreed spelling of a term, in the shape of a translator dictionary entry. */
export function agreed(id: TermId): { tla: number; signs: string; translit: string } {
  const term = GLOSSARY.find((item) => item.id === id);
  if (!term?.hieroglyphs || !term.tlaLemmaId)
    throw new Error(`Glossary term "${id}" has no confirmed spelling`);
  return { tla: Number(term.tlaLemmaId), signs: term.hieroglyphs, translit: term.translit };
}
