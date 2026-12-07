import { Routes } from '@angular/router';

export const DOCUMENTS_ROUTES: Routes = [
  {
    path: '',
    title: 'IT 03-1 | Example',
    loadComponent: () =>
      import('./pages/document-approval/document-approval').then((m) => m.DocumentApprovalPage),
  },
];

export const REQUESTS_ROUTES: Routes = [
  {
    path: '',
    title: 'Requests | Example',
    loadComponent: () =>
      import('./pages/document-request/document-request').then((m) => m.DocumentRequestPage),
  },
];
