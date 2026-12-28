import { ResolveFn, Routes } from '@angular/router';
import { summary } from '../../core/seo/page-meta';
import { articles } from './data/articles.data';

const title: ResolveFn<string> = ({ params }) =>
  (articles.find((a) => a.slug === params['slug'])?.title ?? 'Матеріал не знайдено') +
  ' — magic_gallery';
const description: ResolveFn<string> = ({ params }) =>
  summary(articles.find((a) => a.slug === params['slug'])?.paragraphs[0] ?? '');

export const articleRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '/' },
  {
    path: ':slug',
    title,
    resolve: { description },
    loadComponent: () => import('./article.component'),
  },
];
