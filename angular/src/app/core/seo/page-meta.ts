export const origin = 'https://neteru007.github.io';
export const siteName = 'Neteru Theurgy';

/** The published address of a route: GitHub Pages serves every page from its own directory. */
export function canonicalUrl(routerUrl: string): string {
  const path = routerUrl.split(/[?#]/)[0].replace(/\/+$/, '');
  return origin + path + '/';
}

/** A search description made from a longer text, cut at a word. */
export function summary(text: string, limit = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;
  return clean.slice(0, limit - 1).replace(/[\s,.;:—–-]+\S*$/, '') + '…';
}

export function structuredData(url: string, title: string, description: string): object {
  if (url === origin + '/')
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': origin + '/#website',
      url,
      name: siteName,
      inLanguage: 'uk',
      description,
    };
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    url,
    name: title,
    description: description || undefined,
    inLanguage: 'uk',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Головна', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: title, item: url },
      ],
    },
    isPartOf: {
      '@type': 'WebSite',
      '@id': origin + '/#website',
      url: origin + '/',
      name: siteName,
    },
  };
}
