import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/store-list/store-list.component').then(m => m.StoreListComponent)
  },
  {
    path: 'store/:id',
    loadComponent: () => import('./components/store-detail/store-detail.component').then(m => m.StoreDetailComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
