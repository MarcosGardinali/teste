import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'sobre',
    loadComponent: () => import('./pages/sobre/sobre.page').then( m => m.SobrePage)
  },
  {
    path: 'cursos',
    loadComponent: () => import('./pages/cursos/cursos.page').then( m => m.CursosPage)
  },
  {
    path: 'ads',
    loadComponent: () => import('./pages/ads/ads.page').then( m => m.AdsPage)
  },
  {
    path: 'gestao',
    loadComponent: () => import('./pages/gestao/gestao.page').then( m => m.GestaoPage)
  },
  {
    path: 'mecatronica',
    loadComponent: () => import('./pages/mecatronica/mecatronica.page').then( m => m.MecatronicaPage)
  },
];
