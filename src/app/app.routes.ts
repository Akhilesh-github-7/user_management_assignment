import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  //Public routes
  { path: '',
    loadComponent:() => import('./features/public/landing/landing').then(m => m.Landing)
  },
  { path:'contact', loadComponent: ()=> import('./features/public/contact/contact').then(m => m.Contact)},
  { path: 'login', loadComponent:() => import('./features/admin/login/login').then(m => m.Login)},

  // Admin Dashboard routes
  { path: 'admin',
    loadComponent:() => import('./features/admin/admin-layout/admin-layout').then(m => m.AdminLayout),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full'},
      { path: 'dashboard', loadComponent:() => import('./features/admin/dashboard/dashboard').then(m => m.Dashboard)},
      { path: 'users', loadComponent:() => import('./features/admin/user-management/user-management').then(m => m.UserManagement)},
      { path: 'settings', loadComponent:() => import('./features/admin/settings/settings').then(m => m.Settings)},

]},
{ path: '**', redirectTo: ''},

];
