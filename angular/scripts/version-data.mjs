import { format } from 'prettier';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
const versions = {};
for (const kind of ['demons', 'angels'])
  versions[kind] = createHash('sha256')
    .update(await readFile(new URL('../public/data/' + kind + '.json', import.meta.url)))
    .digest('hex')
    .slice(0, 12);
await writeFile(
  new URL('../src/app/features/theurgy/data/catalog-version.ts', import.meta.url),
  await format(
    '// Generated from reviewed JSON data by scripts/version-data.mjs.\nexport const dataVersions = ' +
      JSON.stringify(versions) +
      ' as const;\n',
    { parser: 'typescript', singleQuote: true, printWidth: 100 },
  ),
);

// Home page cards are derived from the library index, which stays the single source of truth.
const { texts } = JSON.parse(
  await readFile(new URL('../public/kemet/index.json', import.meta.url), 'utf8'),
);
const cards = texts
  .filter((t) => t.featured)
  .map(({ slug, deity, glyph, title, about, hasSigns }) => ({
    slug,
    deity,
    glyph,
    title,
    about,
    hasSigns,
  }));
await writeFile(
  new URL('../src/app/features/kemet/kemet.cards.ts', import.meta.url),
  await format(
    '// Generated from public/kemet/index.json by scripts/version-data.mjs.\nexport const kemetCards = ' +
      JSON.stringify(cards) +
      ' as const;\nexport const kemetArchiveCount = ' +
      (texts.length - cards.length) +
      ';\n',
    { parser: 'typescript', singleQuote: true, printWidth: 100 },
  ),
);
