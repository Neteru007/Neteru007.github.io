/**
 * Shared glossary of Egyptian concepts, used by the library and checked against the translator.
 * Signs are the most frequent spelling of the lemma in the AED-TEI corpus unless noted.
 * Lemma identifiers come from the AED word list; unknown values are left out, never guessed.
 */
export interface GlossaryTerm {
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
