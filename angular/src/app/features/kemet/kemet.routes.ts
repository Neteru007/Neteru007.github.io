import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { summary } from '../../core/seo/page-meta';
import { KemetLibraryService } from './kemet-library.service';

// The text is loaded here and cached, so the page opens complete; the component reports failures.
const text = (slug: string) =>
  inject(KemetLibraryService)
    .text(slug)
    .catch(() => null);
const title: ResolveFn<string> = async ({ params }) =>
  ((await text(params['slug']))?.title ?? 'Текст не знайдено') + ' — magic_gallery';
const description: ResolveFn<string> = async ({ params }) => {
  const found = await text(params['slug']);
  if (!found) return '';
  return summary(
    found.about ||
      `${found.title}: давньоєгипетський текст із транслітерацією та українським перекладом.`,
  );
};

export const kemetRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Гімни та молитви — magic_gallery',
    data: {
      description:
        'Гімни та молитви Давнього Єгипту українською: ієрогліфи, транслітерація, переклад і джерела.',
    },
    loadComponent: () => import('./kemet-list.component'),
  },
  {
    path: 'methodology',
    title: 'Методологія та джерела — magic_gallery',
    data: {
      description:
        'Як підготовлено бібліотеку «Кемет омнісутри»: джерела, статуси рядків і межі перевірки.',
    },
    loadComponent: () => import('./kemet-method.component'),
  },
  {
    path: ':slug',
    title,
    resolve: { description },
    loadComponent: () => import('./kemet-text.component'),
  },
];
