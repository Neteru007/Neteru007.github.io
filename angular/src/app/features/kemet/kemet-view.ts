/** Pure presentation logic of the reading page: settings, filtering, statuses and copying. */
import type { EgyptianVerse, GlyphStatus, KemetText, ReferenceKind } from './kemet.models';

export const TRANSLITERATION_MODES = ['normalized', 'critical'] as const;
export type TransliterationMode = (typeof TRANSLITERATION_MODES)[number];

export interface ReaderSettings {
  hieroglyphs: boolean;
  transliteration: boolean;
  translationUk: boolean;
  translationDe: boolean;
  notes: boolean;
  sources: boolean;
  statuses: boolean;
  hideReconstructed: boolean;
  /** Shown line statuses; an empty list means all lines. */
  filter: readonly GlyphStatus[];
  glyphSize: number;
  transliterationMode: TransliterationMode;
}

export type ReaderFlag = Exclude<
  keyof ReaderSettings,
  'glyphSize' | 'filter' | 'transliterationMode'
>;

export const DEFAULT_SETTINGS: ReaderSettings = {
  hieroglyphs: true,
  transliteration: true,
  translationUk: true,
  translationDe: false,
  notes: false,
  sources: false,
  statuses: true,
  hideReconstructed: false,
  filter: [],
  glyphSize: 2,
  transliterationMode: 'normalized',
};

export const SETTING_LABELS: readonly [ReaderFlag, string][] = [
  ['hieroglyphs', 'Ієрогліфи'],
  ['transliteration', 'Транслітерація'],
  ['translationUk', 'Український переклад'],
  ['translationDe', 'Німецький переклад'],
  ['notes', 'Редакторські примітки'],
  ['sources', 'Джерела рядків'],
  ['statuses', 'Статуси достовірності'],
  ['hideReconstructed', 'Приховати знаки реконструкцій'],
];

export const MODE_INFO: Record<TransliterationMode, { label: string; help: string }> = {
  normalized: { label: 'Нормалізована', help: 'Для зручного читання, без позначок видання.' },
  critical: {
    label: 'Критична',
    help: 'З позначками наукового видання та примітками про відновлені й втрачені місця.',
  },
};

/** Legend of the critical mode. The marks are produced by scripts/kemet/corpus.py. */
export const CRITICAL_MARKS: readonly [string, string][] = [
  ['( )', 'неповно написане, доповнив видавець'],
  ['⟨ ⟩', 'пропущене писарем, додав видавець'],
  ['[ ]', 'втрачене, відновив видавець'],
  ['[…]', 'лакуна: текст втрачено'],
  ['⸢ ⸣', 'пошкоджене'],
  ['⸮ ?', 'сумнівне читання'],
  ['{ }', 'зайве, видавець відкидає'],
  ['⟦ ⟧', 'закреслив писар'],
  ['` ´', 'дописав писар'],
];

export const REFERENCE_LABELS: Record<ReferenceKind, string> = {
  museum: 'Музей',
  photo: 'Фотографія',
  facsimile: 'Факсиміле',
  edition: 'Наукове видання',
  literature: 'Література',
};

export function transliterationOf(verse: EgyptianVerse, mode: TransliterationMode): string {
  return (mode === 'critical' && verse.transliterationCritical) || verse.transliteration;
}

export const STATUS_INFO: Record<GlyphStatus, { icon: string; label: string; help: string }> = {
  original: { icon: '🟢', label: 'Повністю засвідчені', help: 'Знаки збігаються з джерелом.' },
  partial: {
    icon: '🟡',
    label: 'Частково збережені',
    help: 'Знаки з джерела, але для частини слів їх немає.',
  },
  reconstructed: {
    icon: '🟠',
    label: 'Реконструйовані',
    help: 'Знаки складено за написаннями з інших текстів.',
  },
  missing: { icon: '⚪', label: 'Лише транслітерація', help: 'У джерелі знаків немає.' },
  unverified: { icon: '🔵', label: 'Неперевірені', help: 'Походження знаків не з’ясоване.' },
};

/** Filter buttons in reading order; several can be combined. */
export const FILTER_ORDER: readonly GlyphStatus[] = [
  'original',
  'partial',
  'reconstructed',
  'missing',
  'unverified',
];

export function toggleFilter(
  filter: readonly GlyphStatus[],
  status: GlyphStatus,
): readonly GlyphStatus[] {
  return FILTER_ORDER.filter((item) => filter.includes(item) !== (item === status));
}

export function countStatuses(verses: readonly EgyptianVerse[]): Record<GlyphStatus, number> {
  const counts = { original: 0, partial: 0, reconstructed: 0, missing: 0, unverified: 0 };
  for (const { glyphStatus } of verses) counts[glyphStatus]++;
  return counts;
}

function parseFilter(value: Record<string, unknown>): readonly GlyphStatus[] {
  const filter = value['filter'];
  if (Array.isArray(filter)) return FILTER_ORDER.filter((status) => filter.includes(status));
  // Settings saved before the filters were split.
  return value['onlyAttested'] === true ? ['original', 'partial'] : [];
}

export function parseSettings(stored: string | null): ReaderSettings {
  const settings = { ...DEFAULT_SETTINGS };
  try {
    const value: unknown = JSON.parse(stored ?? '{}');
    if (typeof value !== 'object' || value === null) return settings;
    for (const [key] of SETTING_LABELS) {
      const flag = (value as Record<string, unknown>)[key];
      if (typeof flag === 'boolean') settings[key] = flag;
    }
    const mode = (value as Record<string, unknown>)['transliterationMode'];
    settings.transliterationMode =
      TRANSLITERATION_MODES.find((item) => item === mode) ?? 'normalized';
    settings.filter = parseFilter(value as Record<string, unknown>);
    const size = (value as Record<string, unknown>)['glyphSize'];
    if (typeof size === 'number' && size >= 1.4 && size <= 3.6) settings.glyphSize = size;
  } catch {
    // Damaged storage falls back to the defaults.
  }
  return settings;
}

export interface VerseView {
  number: number;
  verse: EgyptianVerse;
  signs: string;
  translit: string;
  uk: string;
  criticalNote: string;
  /** The filters hide this line; it is shown only because the address points to it. */
  revealed: boolean;
}

/** `linked` is the line number from the address: it is shown whatever the settings say. */
export function visibleVerses(
  verses: readonly EgyptianVerse[],
  settings: ReaderSettings,
  linked = 0,
): VerseView[] {
  const views: VerseView[] = [];
  verses.forEach((verse, i) => {
    const number = i + 1;
    const passes = !settings.filter.length || settings.filter.includes(verse.glyphStatus);
    if (!passes && number !== linked) return;
    const hidden =
      !settings.hieroglyphs ||
      (settings.hideReconstructed && verse.glyphStatus === 'reconstructed');
    const signs = hidden ? '' : verse.hieroglyphs;
    // Without signs the transliteration is the only Egyptian text of the line.
    const needsTranslit = settings.transliteration || (settings.hieroglyphs && !signs);
    const translit = needsTranslit ? transliterationOf(verse, settings.transliterationMode) : '';
    // A linked line must not be empty even when every kind of text is switched off.
    const needsUk = settings.translationUk || (number === linked && !signs && !translit);
    const uk = needsUk ? verse.translationUk : '';
    const wantsNote = settings.notes || settings.transliterationMode === 'critical';
    const criticalNote = (wantsNote && verse.criticalNotes) || '';
    views.push({ number, verse, signs, translit, uk, criticalNote, revealed: !passes });
  });
  return views;
}

export type CopyPart = 'hieroglyphs' | 'transliteration' | 'translationUk';

export function copyWarning(verses: readonly EgyptianVerse[], parts: readonly CopyPart[]): string {
  const warnings: string[] = [];
  const egyptian = parts.includes('hieroglyphs');
  if (egyptian && verses.some((v) => v.glyphStatus === 'reconstructed'))
    warnings.push('Увага: ієрогліфи містять реконструкцію, це не напис пам’ятки.');
  if (egyptian && verses.some((v) => v.glyphStatus === 'partial'))
    warnings.push('Увага: частини знаків бракує (позначено «…»).');
  if (parts.includes('translationUk') && verses.some((v) => v.reviewStatus === 'draft'))
    warnings.push('Український переклад ще не перевірений.');
  return warnings.join('\n');
}

export function copyText(
  text: Pick<KemetText, 'title' | 'edition' | 'url'>,
  verses: readonly EgyptianVerse[],
  parts: readonly CopyPart[],
  withSources = false,
  mode: TransliterationMode = 'normalized',
): string {
  const body = verses
    .map((verse) =>
      parts
        .map((part) => (part === 'transliteration' ? transliterationOf(verse, mode) : verse[part]))
        .filter(Boolean)
        .join('\n'),
    )
    .filter(Boolean)
    .join(parts.length > 1 ? '\n\n' : '\n');
  const source = withSources
    ? `${text.title}\nНаукова обробка: ${text.edition}\n${text.url}\n` +
      'Thesaurus Linguae Aegyptiae / AED-TEI, CC BY-SA 4.0'
    : '';
  return [body, copyWarning(verses, parts), source].filter(Boolean).join('\n\n');
}
