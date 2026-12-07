import { Routes } from '@angular/router';

import { MainLayoutComponent } from '@core/layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'documents' },
      {
        path: 'documents',
        loadChildren: () => import('@features/documents/documents.routes').then((m) => m.DOCUMENTS_ROUTES),
      },
      {
        path: 'requests',
        loadChildren: () => import('@features/documents/documents.routes').then((m) => m.REQUESTS_ROUTES),
      },
      {
        path: 'items',
        loadChildren: () => import('@features/items/items.routes').then((m) => m.ITEMS_ROUTES),
      },
      {
        path: '**',
        title: 'Not found | Example',
        loadComponent: () =>
          import('@shared/components/not-found/not-found').then((m) => m.NotFound),
      },
    ],
  },
];
