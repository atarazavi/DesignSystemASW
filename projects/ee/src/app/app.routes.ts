import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Plp } from './plp/plp';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'plp', component: Plp },
  { path: '**', redirectTo: '/home' }
];
