import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Words } from './pages/words/words';
import { Favorites } from './pages/favorites/favorites';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'words',
    component: Words,
  },
  {
    path: 'favorites',
    component: Favorites,
  },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'contact',
    component: Contact,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
