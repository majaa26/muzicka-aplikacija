import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register').then(m => m.Register)
  },
  {
    path: 'albums',
    loadComponent: () =>
      import('./pages/albums/albums').then(m => m.Albums),
    canActivate: [authGuard]
  },
  {
    path: 'albums/:id',
    loadComponent: () =>
      import('./pages/album-detail/album-detail').then(m => m.AlbumDetail),
    canActivate: [authGuard]
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./pages/wishlist/wishlist').then(m => m.WishlistComponent),
    canActivate: [authGuard]
  }
];