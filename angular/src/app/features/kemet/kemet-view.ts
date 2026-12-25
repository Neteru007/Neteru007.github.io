/** Pure presentation logic of the reading page: settings, filtering, statuses and copying. */
import type { EgyptianVerse, GlyphStatus, KemetText } from './kemet.models';

export interface ReaderSettings {
  hieroglyphs: boolean;
  transliteration: boolean;
  translationUk: boolean;
  translationDe: boolean;
  notes: boolean;
  sources: boolean;
  statuses: boolean;
  onlyAttested: boolean;
  hideReconstructed: boolean;
  glyphSize: number;
}

export type ReaderFlag = Exclude<keyof ReaderSettings, 'glyphSize'>;

export const DEFAULT_SETTINGS: ReaderSettings = {
  hieroglyphs: true,
  transliteration: false,
  translationUk: true,
  translationDe: false,
  notes: false,
  sources: false,
  statuses: true,
  onlyAttested: false,
  hideReconstructed: false,
  glyphSize: 2,
};

export const SETTING_LABELS: readonly [ReaderFlag, string][] = [
  ['hieroglyphs', 'Ієрогліфи'],
  ['transliteration', 'Транслітерація'],
  ['translationUk', 'Український переклад'],
  ['translationDe', 'Німецький переклад'],
  ['notes', 'Редакторські примітки'],
  ['sources', 'Джерела рядків'],
  ['statuses', 'Статуси достовірності'],
  ['onlyAttested', 'Лише засвідчені ієрогліфи'],
  ['hideReconstructed', 'Приховати реконструкції'],
];

export const STATUS_INFO: Record<GlyphStatus, { icon: string; label: string; help: string }> = {
  original: { icon: '🟢', label: 'Засвідчені', help: 'Знаки збігаються з джерелом.' },
  partial: {
    icon: '🟡',
    label: 'Неповні знаки',
    help: 'Знаки з джерела, але для частини слів їх немає.',
  },
  reconstructed: {
    icon: '🟠',
    label: 'Реконструкція',
    help: 'Знаки складено за написаннями з інших текстів.',
  },
  missing: { icon: '⚪', label: 'Лише транслітерація', help: 'У джерелі знаків немає.' },
  unverified: { icon: '🔵', label: 'Потребує перевірки', help: 'Походження знаків не з’ясоване.' },
};

export function parseSettings(stored: string | null): ReaderSettings {
  const settings = { ...DEFAULT_SETTINGS };
  try {
    const value: unknown = JSON.parse(stored ?? '{}');
    if (typeof value !== 'object' || value === null) return settings;
    for (const [key] of SETTING_LABELS) {
      const flag = (value as Record<string, unknown>)[key];
      if (typeof flag === 'boolean') settings[key] = flag;
    }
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
}

export function visibleVerses(
  verses: readonly EgyptianVerse[],
  settings: ReaderSettings,
): VerseView[] {
  return verses
    .map((verse, i) => {
      const hidden =
        !settings.hieroglyphs ||
        (settings.hideReconstructed && verse.glyphStatus === 'reconstructed');
      const signs = hidden ? '' : verse.hieroglyphs;
      // Without signs the transliteration is the only Egyptian text of the line.
      const needsTranslit = settings.transliteration || (settings.hieroglyphs && !signs);
      return { number: i + 1, verse, signs, translit: needsTranslit ? verse.transliteration : '' };
    })
    .filter(
      ({ verse }) =>
        !settings.onlyAttested ||
        verse.glyphStatus === 'original' ||
        verse.glyphStatus === 'partial',
    );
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
): string {
  const body = verses
    .map((verse) =>
      parts
        .map((part) => verse[part])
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
