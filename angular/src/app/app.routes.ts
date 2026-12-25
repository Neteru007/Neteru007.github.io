import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Таро онлайн, руни та Дизайн людини — magic_gallery',
    loadComponent: () => import('./features/home/home.component'),
  },
  { path: 'articles/:slug', loadComponent: () => import('./features/articles/article.component') },
  {
    path: 'kemet',
    title: 'Гімни та молитви — magic_gallery',
    loadComponent: () => import('./features/kemet/kemet-list.component'),
  },
  {
    path: 'kemet/methodology',
    loadComponent: () => import('./features/kemet/kemet-method.component'),
    title: 'Методологія та джерела — magic_gallery',
  },
  { path: 'kemet/:slug', loadComponent: () => import('./features/kemet/kemet-text.component') },
  {
    path: 'divination',
    loadComponent: () => import('./features/divination/divination.component'),
    loadChildren: () =>
      import('./features/divination/divination.routes').then((m) => m.divinationRoutes),
  },
  {
    path: 'natal-chart',
    title: 'Натальна карта — Neteru Theurgy',
    loadComponent: () => import('./features/natal-chart/natal-chart.component'),
  },
  {
    path: 'planetary-calendar',
    title: 'Планетарний календар — Neteru Theurgy',
    loadComponent: () => import('./features/planetary-calendar/planetary-calendar.component'),
  },
  {
    path: 'human-design/intro',
    title: 'Що таке дизайн людини — magic_gallery',
    loadComponent: () => import('./features/human-design/intro/intro.component'),
  },
  {
    path: 'human-design',
    title: 'Дизайн людини — magic_gallery',
    loadComponent: () => import('./features/human-design/human-design.component'),
  },
  {
    path: 'translator',
    title: 'Перекладач давньоєгипетською — magic_gallery',
    loadComponent: () => import('./features/translator/translator.component'),
  },
  {
    path: 'forum',
    title: 'Форум — magic_gallery',
    loadComponent: () => import('./features/forum/forum.component'),
    loadChildren: () => import('./features/forum/forum.routes').then((m) => m.forumRoutes),
  },
  {
    path: 'belial',
    title: 'Викликати Беліала — magic_gallery',
    loadComponent: () => import('./features/belial/belial.component'),
  },
  {
    path: '',
    loadComponent: () => import('./features/theurgy/theurgy.component'),
    loadChildren: () => import('./features/theurgy/theurgy.routes').then((m) => m.theurgyRoutes),
  },
  {
    path: '**',
    title: 'Сторінку не знайдено — magic_gallery',
    loadComponent: () => import('./shared/not-found/not-found.component'),
  },
];
