// Checks the finished site in dist/site/browser as a visitor and a search engine will get it.
import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { origin } from '../src/app/core/seo/page-meta.ts';

const root = fileURLToPath(new URL('../dist/site/browser/', import.meta.url));
const exists = (file) =>
  access(path.join(root, file)).then(
    () => true,
    () => false,
  );
const pageFiles = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
const canonicals = new Set();
const links = new Set();

for (const file of pageFiles) {
  const html = await readFile(path.join(root, file), 'utf8');
  if (/^google[a-f0-9]+\.html$/.test(file)) {
    assert.equal(html.trim(), 'google-site-verification: ' + file);
    continue;
  }
  if (html.includes('http-equiv="refresh"')) continue;
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"?#]*)/g)) links.add(link);
  // The client-only shell gets its title and content in the browser.
  if (!html.includes('ng-server-context')) continue;

  const expected = origin + '/' + file.replace(/index\.html$/, '');
  assert.equal(html.match(/rel="canonical" href="([^"]+)"/)?.[1], expected, 'Canonical: ' + file);
  canonicals.add(expected);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, 'Exactly one h1: ' + file);
  assert(/<title>[^<]{5,}<\/title>/.test(html), 'Title: ' + file);
  assert(/<meta name="description" content="[^"]{15,}/.test(html), 'Description: ' + file);
  assert(!html.includes('"/#/'), 'Old hash link: ' + file);
  const data = JSON.parse(html.match(/application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(data.url, expected);
}

const broken = [];
for (const link of links) {
  const target = decodeURI(link);
  if (!(await exists(target.endsWith('/') ? target + 'index.html' : target))) broken.push(link);
}
assert.deepEqual(broken, [], 'Links must lead to published files, with a trailing slash for pages');

const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
assert.deepEqual(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort(),
  [...canonicals].sort(),
);
for (const file of ['404.html', 'robots.txt', 'swisseph.wasm', 'catalogues/3rdpartylicenses.txt'])
  assert(await exists(file), 'Missing ' + file);
console.log(`${canonicals.size} pages, ${links.size} internal links and the sitemap pass.`);
