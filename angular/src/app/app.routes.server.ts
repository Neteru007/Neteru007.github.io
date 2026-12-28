import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { articles } from './features/articles/data/articles.data';
import { KemetLibraryService } from './features/kemet/kemet-library.service';
import { notoriaArts } from './features/theurgy/pages/ars-notoria/arts/notoria-arts.data';

const catalogIds = async () => Array.from({ length: 72 }, (_, i) => ({ id: String(i + 1) }));

/** Every page is written to HTML at build time, except the ones that depend on the visitor. */
export const serverRoutes: ServerRoute[] = [
  { path: 'forum/**', renderMode: RenderMode.Client },
  { path: 'demonology/quiz', renderMode: RenderMode.Client },
  { path: 'demonology/badge/:badgeId', renderMode: RenderMode.Client },
  { path: 'demonology/:id', renderMode: RenderMode.Prerender, getPrerenderParams: catalogIds },
  { path: 'angelology/:id', renderMode: RenderMode.Prerender, getPrerenderParams: catalogIds },
  {
    path: 'articles/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => articles.map(({ slug }) => ({ slug })),
  },
  {
    path: 'ars-notoria/:artId',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => notoriaArts.map(({ id }) => ({ artId: id })),
  },
  {
    path: 'kemet/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      (await inject(KemetLibraryService).index()).map(({ slug }) => ({ slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
