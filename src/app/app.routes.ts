import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { Details } from './pages/details/details.component';
import { NotFound } from './pages/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Real estate, Apartments, Mortgages & Home Values',
  },
  {
    path: 'details/:id',
    component: Details,
  },
  { path: '**', component: NotFound}
];
