import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home-page/home-page').then(m => m.HomePage),
  },
  // remotes будут здесь
];
