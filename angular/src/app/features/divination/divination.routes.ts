import { Routes } from '@angular/router';
export const divinationRoutes: Routes = [
  { path: '', redirectTo: 'tarot', pathMatch: 'full' },
  {
    path: 'tarot',
    title: 'Таро — magic_gallery',
    data: {
      description: 'Три карти на минуле, теперішнє й майбутнє, українські тлумачення та поради.',
    },
    loadComponent: () => import('./tarot/tarot.component'),
  },
  {
    path: 'runes/protective-magic',
    title: 'Рунічна захисна магія — magic_gallery',
    data: { description: 'Символіка 24 рун, активація, гальдор, амулети й побудова рунескриптів.' },
    loadComponent: () => import('./rune-magic/rune-magic.component'),
  },
  {
    path: 'runes',
    title: 'Руни — magic_gallery',
    data: {
      description:
        '24 знаки Старшого Футарку: назви, історичні образи та сучасні символічні прочитання.',
    },
    loadComponent: () => import('./runes/runes.component'),
  },
];
