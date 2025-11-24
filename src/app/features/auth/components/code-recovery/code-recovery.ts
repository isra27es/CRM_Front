// src/app/features/auth/components/Recover/code-recovery.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';
import { ResetPasswordRequest } from '../../../../core/models/auth.model';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './code-recovery.html',
})
export class ResetPasswordComponent implements OnInit {
  newPassword = '';
  confirmPassword = '';
  showPassword = false;

  loading = false;
  errorMessage = '';
  successMessage = '';

  private userId = '';
  private token = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    const params = new URLSearchParams(window.location.search);
    this.userId = params.get('userId') ?? '';
    this.token = params.get('token') ?? '';

    if (!this.userId || !this.token) {
      this.errorMessage = 'Enlace inválido o incompleto.';
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  updatePassword(): void {
    if (!this.userId || !this.token) {
      this.errorMessage = 'Enlace inválido. Solicita un nuevo correo de recuperación.';
      return;
    }

    if (!this.newPassword || this.newPassword.length < 8) {
      this.errorMessage = 'La contraseña debe tener al menos 8 caracteres.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden.';
      return;
    }

    const payload: ResetPasswordRequest = {
      userId: this.userId,
      token: this.token,
      newPassword: this.newPassword,
    };

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.resetPassword(payload).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Contraseña actualizada correctamente. Serás redirigido al login.';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message ?? 'Error al actualizar la contraseña.';
      },
    });
  }

  backToLogin(): void {
    this.router.navigate(['/login']);
  }
}
