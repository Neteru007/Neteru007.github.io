import { Routes } from '@angular/router';
import { guides } from './data/guides';

export const guideRoutes: Routes = guides.map((guide) => ({
  path: guide.slug,
  title: guide.title + ' — Neteru Theurgy',
  data: { guide, description: guide.description },
  loadComponent: () => import('./guide.component'),
}));
