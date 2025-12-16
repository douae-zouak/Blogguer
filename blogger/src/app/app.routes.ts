import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { RegisterBlogguerComponent } from './pages/register-blogguer/register-blogguer.component';
import { HomeReaderComponent } from './pages/home-reader/home-reader.component';
import { authGuard } from '../auth.guard';
import { readerGuard, bloggerGuard } from '../role.guard';

export const routes: Routes = [
  // Redirection par défaut (si Home existait, mais pour l'instant je ne suis pas sûr s'il y a un HomeComponent.
  // D'après list_dir il y a un dossier `home`. Je vais supposer qu'il y a un composant.)
  // Je vais d'abord mettre login en defaut si pas authentifié, ou home.
  // Pour faire simple et suivre le plan:

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'register_bogguer', component: RegisterBlogguerComponent },
  { path: 'home', component: HomeReaderComponent, canActivate: [authGuard] },
  {
    path: 'reader/home',
    canActivate: [readerGuard],
    loadComponent: () =>
      import('./pages/home-reader/home-reader.component').then((m) => m.HomeReaderComponent),
  },
  // {
  //   path: 'reader',
  //   canActivate: [readerGuard],
  //   children: [
  //     {
  //       path: 'home_reader',
  //       loadComponent: () =>
  //         import('./pages/home-reader/home-reader.component').then((m) => m.HomeReaderComponent),
  //     },
  //     // {
  //     //   path: 'favorites',
  //     //   loadComponent: () => import('./components/reader/favorites/favorites.component').then(m => m.FavoritesComponent)
  //     // },
  //     // {
  //     //   path: 'blog/:id',
  //     //   loadComponent: () => import('./components/reader/blog-detail/blog-detail.component').then(m => m.BlogDetailComponent)
  //     // }
  //     // Ajoutez d'autres routes reader ici
  //   ],
  // },

    // Routes protégées pour BLOGGER
  {
    path: 'blogger/dashboard',
    canActivate: [bloggerGuard],
    loadComponent: () => import('./pages/dashboard-blogguer/dashboard-blogguer.component').then(m => m.DashboardBlogguerComponent)
  },
  {
    path: 'post/:id',
    loadComponent: () => import('./pages/post-detail/post-detail').then((m) => m.PostDetail),
  },
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },

  // Fallback
  { path: '**', redirectTo: '' },
];
