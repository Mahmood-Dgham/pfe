import { Routes } from '@angular/router';
import { Loginng } from './loginng/loginng';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: Loginng },
  { path: 'dashboard', component: Dashboard }
];
