import { Routes } from '@angular/router';

export const ITEMS_ROUTES: Routes = [
  {
    path: '',
    title: 'Item master | Example',
    loadComponent: () => import('./pages/item-master/item-master').then((m) => m.ItemMasterPage),
  },
];
