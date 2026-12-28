import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { canonicalUrl, siteName, structuredData } from './page-meta';

/** Keeps title, description, canonical address and structured data in step with the route. */
@Injectable({ providedIn: 'root' })
export class PageMetaStrategy extends TitleStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot) ?? siteName;
    const data = deepest(snapshot.root).data;
    const description = (data['description'] as string | undefined) ?? '';
    const url = canonicalUrl(snapshot.url);

    this.title.setTitle(title);
    this.setMeta('name', 'description', description);
    this.setMeta('name', 'robots', data['noindex'] ? 'noindex' : 'index,follow');
    this.setMeta('property', 'og:title', title);
    this.setMeta('property', 'og:description', description);
    this.setMeta('property', 'og:url', url);
    this.headElement('link', 'rel', 'canonical').setAttribute('href', url);
    this.headElement('script', 'type', 'application/ld+json').textContent = JSON.stringify(
      structuredData(url, title, description),
    ).replaceAll('<', '\\u003c');
  }

  private setMeta(kind: 'name' | 'property', key: string, content: string): void {
    if (content) this.meta.updateTag({ [kind]: key, content });
    else this.meta.removeTag(`${kind}="${key}"`);
  }
  private headElement(tag: string, attribute: string, value: string): Element {
    const found = this.document.head.querySelector(`${tag}[${attribute}="${value}"]`);
    if (found) return found;
    const created = this.document.createElement(tag);
    created.setAttribute(attribute, value);
    return this.document.head.appendChild(created);
  }
}
function deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  return route.firstChild ? deepest(route.firstChild) : route;
}
