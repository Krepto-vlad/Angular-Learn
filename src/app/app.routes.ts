import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent), 
    title: 'Real estate, Apartments, Mortgages & Home Values',
  },
  {
    path: 'details/:id',
    loadComponent: () =>
      import('./pages/details/details.component').then((m) => m.Details), 
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFound), 
  },
];
