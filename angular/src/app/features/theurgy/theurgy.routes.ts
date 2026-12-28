import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';
import { catchError, map, Observable, of } from 'rxjs';
import { summary } from '../../core/seo/page-meta';
import { CatalogEntry } from './data/catalog.models';
import { CatalogService } from './data/catalog.service';

// Catalogue data is loaded and cached before the page opens; the components report failures.
const entries = (route: ActivatedRouteSnapshot): Observable<CatalogEntry[]> =>
  inject(CatalogService)
    .entries(route.data['kind'])
    .pipe(catchError(() => of([])));
const entry = (route: ActivatedRouteSnapshot) =>
  entries(route).pipe(map((all) => all.find(({ id }) => String(id) === route.params['id'])));
const entryTitle: ResolveFn<string> = (route) =>
  entry(route).pipe(map((e) => (e?.name ?? 'Запис не знайдено') + ' — magic_gallery'));
const entryDescription: ResolveFn<string> = (route) =>
  entry(route).pipe(map((e) => summary(e ? `${e.name}: ${e.description}` : '')));
const art = (route: ActivatedRouteSnapshot) =>
  import('./pages/ars-notoria/arts/notoria-arts.data').then(({ notoriaArts }) =>
    notoriaArts.find(({ id }) => id === route.params['artId']),
  );
const artTitle: ResolveFn<string> = async (route) =>
  `${(await art(route))?.title ?? 'Науку не знайдено'} — Ars Notoria — magic_gallery`;
const artDescription: ResolveFn<string> = async (route) =>
  summary((await art(route))?.description ?? '');

export const theurgyRoutes: Routes = [
  {
    path: 'theurgy',
    title: 'Теургія — magic_gallery',
    data: {
      description:
        'Імена, образи й тексти. Галереї та навчальні розділи для уважного дослідження історичних джерел.',
    },
    loadComponent: () => import('./pages/overview/overview.component'),
  },
  {
    path: 'enochian',
    title: 'Єнохіанська магія — magic_gallery',
    data: {
      description: 'Ключі, Сторожові вежі, Таблиця Єднання та 30 Ефірів за The Enochian Workbook.',
    },
    loadComponent: () => import('./pages/enochian/enochian.component'),
  },
  {
    path: 'ars-notoria',
    title: 'Ars Notoria — magic_gallery',
    data: {
      description:
        'Сім вільних наук, молитви та історичні ноти: вступ до соломонівського мистецтва пізнання.',
    },
    loadComponent: () => import('./pages/ars-notoria/ars-notoria.component'),
  },
  {
    path: 'ars-notoria/:artId',
    title: artTitle,
    resolve: { description: artDescription },
    loadComponent: () => import('./pages/ars-notoria/arts/art-detail.component'),
  },
  { path: 'overview', redirectTo: 'theurgy', pathMatch: 'full' },
  {
    path: 'demonology',
    data: {
      kind: 'demons',
      description: '72 духи: історичні гравюри, сигіли, описи за гримуаром, відповідності та енни.',
    },
    resolve: { entries },
    title: 'Демонологія — magic_gallery',
    loadComponent: () => import('./pages/catalog/catalog.component'),
  },
  {
    path: 'angelology',
    data: {
      kind: 'angels',
      description: 'Шем га-Мефораш: печаті та імена, описи за Лененом, стихії, планети й псалми.',
    },
    resolve: { entries },
    title: 'Ангелологія — magic_gallery',
    loadComponent: () => import('./pages/catalog/catalog.component'),
  },
  {
    path: 'demonology/quiz',
    title: 'Основи демонології — Neteru Theurgy',
    loadComponent: () => import('./pages/demonology-quiz/demonology-quiz.component'),
  },
  {
    path: 'demonology/badge/:badgeId',
    title: 'Перевірка бейджа — Neteru Theurgy',
    loadComponent: () => import('./pages/demonology-quiz/demonology-quiz.component'),
  },
  {
    path: 'demonology/:id',
    data: { kind: 'demons' },
    title: entryTitle,
    resolve: { description: entryDescription },
    loadComponent: () => import('./pages/detail/detail.component'),
  },
  {
    path: 'angelology/:id',
    data: { kind: 'angels' },
    title: entryTitle,
    resolve: { description: entryDescription },
    loadComponent: () => import('./pages/detail/detail.component'),
  },
];
