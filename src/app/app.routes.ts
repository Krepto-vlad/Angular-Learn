import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { Details } from './pages/details/details.component';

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
];
