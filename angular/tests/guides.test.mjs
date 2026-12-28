import test from 'node:test';
import assert from 'node:assert/strict';
import { bundledModule } from './helpers.mjs';

const { guides } = await bundledModule('features/guides/data/guides.ts');
const { canonicalUrl, summary } = await bundledModule('core/seo/page-meta.ts');

test('all published guide addresses are kept', () => {
  assert.deepEqual(guides.map(({ slug }) => slug).sort(), [
    'anhelolohiia',
    'demonolohiia',
    'dyzain-liudyny',
    'mag-kyiv',
    'magichni-poslugy',
    'magiia-kyiv',
    'mahiia-ta-praktyky',
    'poslugy',
    'pro-mene',
    'runy-online',
    'shaman-kyiv',
    'tarot-online',
    'tarot-zamovyty',
    'vidma-kyiv',
    'vidmy-ukraina',
  ]);
});
test('every guide is complete and no link uses the old hash addresses', () => {
  for (const guide of guides) {
    for (const field of ['title', 'description', 'heading', 'intro'])
      assert(guide[field], guide.slug);
    assert.equal(!guide.action, !guide.href, guide.slug);
  }
  const text = JSON.stringify(guides);
  assert(!text.includes('#/'));
  assert(!/\d+\s*(?:грн|₴|EUR|USD)/.test(text));
  assert(!text.includes('vrfl='));
});
test('canonical addresses end with a slash and carry no query or fragment', () => {
  assert.equal(canonicalUrl('/'), 'https://neteru007.github.io/');
  assert.equal(canonicalUrl('/kemet/isis?line=4'), 'https://neteru007.github.io/kemet/isis/');
  assert.equal(canonicalUrl('/#library'), 'https://neteru007.github.io/');
});
test('a long description is cut at a word', () => {
  assert.equal(summary('Коротко.'), 'Коротко.');
  const cut = summary('слово '.repeat(60));
  assert(cut.length <= 160 && cut.endsWith('слово…'));
});
