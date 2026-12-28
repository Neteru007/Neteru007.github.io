/**
 * Before December 2026 every section lived behind a hash: /#/kemet/isis?line=4.
 * Such links are still in bookmarks, messages and search results.
 */
export function legacyTarget(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const [, path, rest] = /^([^?#]*)(.*)$/.exec(hash.slice(1))!;
  // Collapsing slashes also keeps an address like #//host inside this site.
  return ('/' + path + '/').replace(/[/\\]{2,}/g, '/') + rest;
}
