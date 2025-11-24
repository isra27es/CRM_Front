import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/components/login/login';
import { UserList } from './features/users/components/user-list/user-list';
import { authGuard } from './core/guards/auth-guard';
import { ForgotPasswordComponent } from './features/auth/components/Recover/forgot-password';
import { ResetPasswordComponent } from './features/auth/components/code-recovery/code-recovery';
export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/components/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'users',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/users/components/user-list/user-list').then((m) => m.UserList),
  },
  {
    path: 'recover-password',
    // 👇 IMPORTA TU COMPONENTE DE CAMBIO DE CONTRASEÑA
    loadComponent: () =>
      import('./features/auth/components/code-recovery/code-recovery').then(
        (m) => m.ResetPasswordComponent
      ),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./features/auth/components/Recover/forgot-password').then(
        (m) => m.ForgotPasswordComponent
      ),
  },
  { path: '**', redirectTo: '/login' },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
];
