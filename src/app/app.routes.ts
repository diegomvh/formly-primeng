import { Routes } from '@angular/router';
import { SHOWCASE_PAGES } from './showcase/registry';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: SHOWCASE_PAGES[0].path },
  ...SHOWCASE_PAGES.map((page) => ({
    path: page.path,
    title: `${page.title} · Formly PrimeNG`,
    loadComponent: () => import('./showcase/showcase-page.component').then((m) => m.ShowcasePageComponent),
    data: { page },
  })),
  { path: '**', redirectTo: SHOWCASE_PAGES[0].path },
];
