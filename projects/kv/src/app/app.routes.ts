import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { PlpComponent } from './plp/plp';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'plp', component: PlpComponent },
  { path: '**', redirectTo: '/home' }
];
