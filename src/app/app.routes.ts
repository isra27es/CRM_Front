import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/components/login/login';
import { authGuard } from './core/guards/auth-guard';
import { ForgotPasswordComponent } from './features/auth/components/Recover/forgot-password';
import { ResetPasswordComponent } from './features/auth/components/code-recovery/code-recovery';

export const routes: Routes = [
  // ======== RUTAS PÚBLICAS (SIN GUARD) ========
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent,
  },
  {
    // esta es la que viene en el link del correo
    path: 'recover-password',
    component: ResetPasswordComponent,
  },

  // ======== RUTAS PROTEGIDAS (CON GUARD) ========
  {
    path: 'users',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/users/components/user-list/user-list').then((m) => m.UserList),
  },
  {
    path: 'change-password',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/auth/components/change-password/change-password.component').then(
        (m) => m.ChangePasswordComponent
      ),
  },
  {
    path: 'send-email',
    loadComponent: () =>
      import('./features/email/send-email/send-email').then((m) => m.SendEmailComponent),
    canActivate: [authGuard],
  },
  {
    path: 'emails',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/email/email-list/email-list').then((m) => m.EmailListComponent),
  },
  {
    path: 'emails/user/:userId',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/email/email-list/email-list').then((m) => m.EmailListComponent),
  },

  // ======== CUALQUIER OTRA → LOGIN =========
  {
    path: '**',
    redirectTo: 'login',
  },
];
