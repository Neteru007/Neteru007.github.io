import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Таро онлайн, демонологія, магія та руни | Neteru Theurgy',
    data: {
      description:
        'Таро онлайн українською: розклади на кохання, стосунки, роботу й майбутнє. Демонологія, Гоетія, руни, ритуальна магія та езотеричні традиції України.',
    },
    loadComponent: () => import('./features/home/home.component'),
  },
  {
    path: 'articles',
    loadChildren: () => import('./features/articles/articles.routes').then((m) => m.articleRoutes),
  },
  {
    path: 'kemet',
    loadChildren: () => import('./features/kemet/kemet.routes').then((m) => m.kemetRoutes),
  },
  {
    path: 'divination',
    loadComponent: () => import('./features/divination/divination.component'),
    loadChildren: () =>
      import('./features/divination/divination.routes').then((m) => m.divinationRoutes),
  },
  {
    path: 'natal-chart',
    title: 'Натальна карта — Neteru Theurgy',
    data: {
      description:
        'Розрахунок натальної карти за датою, часом і місцем народження: планети, знаки, аспекти та доми.',
    },
    loadComponent: () => import('./features/natal-chart/natal-chart.component'),
  },
  {
    path: 'planetary-calendar',
    title: 'Планетарний календар — Neteru Theurgy',
    data: {
      description: 'Планетарні години, фази Місяця, знаки зодіаку та пошук астрологічних положень.',
    },
    loadComponent: () => import('./features/planetary-calendar/planetary-calendar.component'),
  },
  {
    path: 'occult-astrology',
    title: 'Астрологія окультна — Neteru Theurgy',
    data: {
      description: 'Окультна астрологія: натальна карта, планетарний календар і Дизайн людини.',
    },
    loadComponent: () => import('./features/occult-astrology/occult-astrology.component'),
  },
  {
    path: 'human-design/intro',
    title: 'Що таке дизайн людини — magic_gallery',
    data: {
      description:
        'Що таке Дизайн людини: просте пояснення системи, бодіграфа та основних понять українською.',
    },
    loadComponent: () => import('./features/human-design/intro/intro.component'),
  },
  {
    path: 'human-design',
    title: 'Дизайн людини — magic_gallery',
    data: {
      description:
        'Розрахунок бодіграфа за даними народження, детальне пояснення українською та особистий звіт для друку.',
    },
    loadComponent: () => import('./features/human-design/human-design.component'),
  },
  {
    path: 'translator',
    title: 'Перекладач давньоєгипетською — magic_gallery',
    data: {
      description: 'Перекладач українських слів давньоєгипетською: ієрогліфи та транслітерація.',
    },
    loadComponent: () => import('./features/translator/translator.component'),
  },
  {
    path: 'forum',
    title: 'Форум — magic_gallery',
    data: { description: 'Запитуйте, діліться досвідом і досліджуйте разом.' },
    loadComponent: () => import('./features/forum/forum.component'),
    loadChildren: () => import('./features/forum/forum.routes').then((m) => m.forumRoutes),
  },
  {
    path: 'belial',
    title: 'Викликати Беліала — magic_gallery',
    data: { description: 'Інтерактивна сторінка: спробуйте викликати Беліала.' },
    loadComponent: () => import('./features/belial/belial.component'),
  },
  {
    path: '',
    loadChildren: () => import('./features/guides/guides.routes').then((m) => m.guideRoutes),
  },
  {
    path: '',
    loadComponent: () => import('./features/theurgy/theurgy.component'),
    loadChildren: () => import('./features/theurgy/theurgy.routes').then((m) => m.theurgyRoutes),
  },
  {
    path: '**',
    title: 'Сторінку не знайдено — magic_gallery',
    data: { noindex: true },
    loadComponent: () => import('./shared/not-found/not-found.component'),
  },
];
