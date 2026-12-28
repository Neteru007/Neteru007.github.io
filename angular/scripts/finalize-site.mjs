// Completes the Angular output for GitHub Pages: fallback pages, sitemap and licence notices.
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const output = fileURLToPath(new URL('../dist/site/', import.meta.url));
const site = path.join(output, 'browser');
const shell = path.join(site, 'index.csr.html');
const { origin } = await import('../src/app/core/seo/page-meta.ts');

// Rendered in the browser only: they depend on the visitor's account.
const clientPages = ['forum', 'demonology/quiz'];
for (const page of clientPages) {
  await mkdir(path.join(site, page), { recursive: true });
  await copyFile(shell, path.join(site, page, 'index.html'));
}
// GitHub Pages answers unknown addresses with 404.html: forum topics and badges open through it.
await copyFile(shell, path.join(site, '404.html'));
await rm(shell);

const { routes } = JSON.parse(await readFile(path.join(output, 'prerendered-routes.json'), 'utf8'));
const urls = [];
for (const route of Object.keys(routes).sort()) {
  const html = await readFile(path.join(site, route, 'index.html'), 'utf8');
  // Angular writes redirecting routes as pages with a refresh tag.
  if (/http-equiv="refresh"|name="robots" content="noindex/.test(html)) continue;
  urls.push(origin + (route === '/' ? '/' : route + '/'));
}
await writeFile(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
await copyFile(
  path.join(output, '3rdpartylicenses.txt'),
  path.join(site, 'catalogues/3rdpartylicenses.txt'),
);
console.log(`Site is ready in dist/site/browser: ${urls.length} pages in the sitemap.`);
