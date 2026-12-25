/** Data model of the Kemet library and runtime validation of its JSON files. */

export const GLYPH_STATUSES = [
  'original',
  'reconstructed',
  'partial',
  'missing',
  'unverified',
] as const;
/** What a reference of the monument is; `literature` lists books that were not consulted. */
export const REFERENCE_KINDS = ['museum', 'photo', 'facsimile', 'edition', 'literature'] as const;
export const REVIEW_STATUSES = ['draft', 'reviewed', 'verified'] as const;

export type GlyphStatus = (typeof GLYPH_STATUSES)[number];
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];
export type ReferenceKind = (typeof REFERENCE_KINDS)[number];

export interface EgyptianVerse {
  id: string;
  hieroglyphs: string;
  /** Normalised form, for reading. */
  transliteration: string;
  /** Form with the marks of the scholarly edition; absent when it equals the normalised one. */
  transliterationCritical?: string;
  translationUk: string;
  translationDe?: string;
  sourceUrl: string;
  tlaSentenceId?: string;
  glyphStatus: GlyphStatus;
  reviewStatus: ReviewStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  editorialNotes?: string;
  /** What the edition restored, doubts or lost in this line. */
  criticalNotes?: string;
}

export interface MonumentReference {
  kind: ReferenceKind;
  title: string;
  url?: string;
}

/** The physical object that carries the text. */
export interface Monument {
  object: string;
  collection: string;
  inventory: string;
  date: string;
  origin: string;
  passage: string;
  references: MonumentReference[];
}

export interface KemetText {
  slug: string;
  group: string;
  deity: string;
  glyph: string;
  title: string;
  about: string;
  source: string;
  edition: string;
  url: string;
  note?: string;
  noteUrl?: string;
  monument?: Monument;
  lines: EgyptianVerse[];
}

export interface KemetIndexEntry {
  slug: string;
  group: string;
  featured: boolean;
  deity: string;
  glyph: string;
  title: string;
  about: string;
  hasSigns: boolean;
  lines: number;
  first: string;
}

export class KemetDataError extends Error {}

type Json = Record<string, unknown>;

function record(value: unknown, where: string): Json {
  if (typeof value !== 'object' || value === null || Array.isArray(value))
    throw new KemetDataError(`${where}: object expected`);
  return value as Json;
}

function strings(object: Json, keys: readonly string[], where: string): void {
  for (const key of keys)
    if (typeof object[key] !== 'string')
      throw new KemetDataError(`${where}: "${key}" must be a string`);
}

function optionalStrings(object: Json, keys: readonly string[], where: string): void {
  strings(
    object,
    keys.filter((key) => object[key] !== undefined),
    where,
  );
}

function webUrl(value: unknown, where: string): void {
  if (typeof value !== 'string' || !/^https:\/\/\S+$/.test(value))
    throw new KemetDataError(`${where}: https URL expected`);
}

function verse(value: unknown, where: string): void {
  const line = record(value, where);
  strings(line, ['id', 'hieroglyphs', 'transliteration', 'translationUk'], where);
  optionalStrings(
    line,
    [
      'transliterationCritical',
      'translationDe',
      'tlaSentenceId',
      'reviewedBy',
      'reviewedAt',
      'editorialNotes',
      'criticalNotes',
    ],
    where,
  );
  webUrl(line['sourceUrl'], where);
  if (!GLYPH_STATUSES.includes(line['glyphStatus'] as GlyphStatus))
    throw new KemetDataError(`${where}: unknown glyphStatus`);
  if (!REVIEW_STATUSES.includes(line['reviewStatus'] as ReviewStatus))
    throw new KemetDataError(`${where}: unknown reviewStatus`);
  // A review claim is only valid when it says who checked the line and when.
  if (line['reviewStatus'] !== 'draft' && !(line['reviewedBy'] && line['reviewedAt']))
    throw new KemetDataError(`${where}: reviewed line without reviewer and date`);
  if ((line['glyphStatus'] === 'missing') !== !line['hieroglyphs'])
    throw new KemetDataError(`${where}: glyphStatus does not match the signs`);
}

function monument(value: unknown, where: string): void {
  const object = record(value, where);
  strings(object, ['object', 'collection', 'inventory', 'date', 'origin', 'passage'], where);
  const references = object['references'];
  if (!Array.isArray(references) || !references.length)
    throw new KemetDataError(`${where}: no references`);
  for (const item of references) {
    const reference = record(item, where);
    strings(reference, ['title'], where);
    if (!REFERENCE_KINDS.includes(reference['kind'] as ReferenceKind))
      throw new KemetDataError(`${where}: unknown kind of reference`);
    if (reference['url'] !== undefined) webUrl(reference['url'], where);
  }
}

export function parseText(value: unknown): KemetText {
  const text = record(value, 'text');
  strings(text, ['slug', 'group', 'deity', 'glyph', 'title', 'about', 'source', 'edition'], 'text');
  optionalStrings(text, ['note'], 'text');
  webUrl(text['url'], 'text');
  if (text['noteUrl'] !== undefined) webUrl(text['noteUrl'], 'text');
  if (text['monument'] !== undefined) monument(text['monument'], `${text['slug']} monument`);
  const lines = text['lines'];
  if (!Array.isArray(lines) || !lines.length) throw new KemetDataError('text: no lines');
  lines.forEach((line, i) => verse(line, `${text['slug']} line ${i + 1}`));
  return value as KemetText;
}

export function parseIndex(value: unknown): KemetIndexEntry[] {
  const index = record(value, 'index');
  const texts = index['texts'];
  if (index['schemaVersion'] !== 1 || !Array.isArray(texts))
    throw new KemetDataError('index: unsupported format');
  texts.forEach((item, i) => {
    const entry = record(item, `index ${i}`);
    strings(entry, ['slug', 'group', 'deity', 'glyph', 'title', 'about', 'first'], `index ${i}`);
    if (typeof entry['lines'] !== 'number' || typeof entry['featured'] !== 'boolean')
      throw new KemetDataError(`index ${i}: wrong types`);
  });
  return texts as KemetIndexEntry[];
}
