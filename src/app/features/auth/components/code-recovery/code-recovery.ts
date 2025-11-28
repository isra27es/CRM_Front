// src/app/features/auth/components/Recover/code-recovery.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';
import { ResetPasswordRequest } from '../../../../core/models/auth.model';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './code-recovery.html',
})
export class ResetPasswordComponent implements OnInit {
  // ====== campos que usa el HTML ======
  newPassword = '';
  confirmPassword = '';
  showPassword = false;

  loading = false;
  errorMessage = '';
  successMessage = '';

  // ====== datos que vienen desde el link del correo ======
  private userId = '';
  private token = '';

  // inyección de dependencias
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);

  ngOnInit(): void {
    // Leemos los query params: ?userId=...&token=...
    this.userId = this.route.snapshot.queryParamMap.get('userId') ?? '';
    this.token = this.route.snapshot.queryParamMap.get('token') ?? '';

    if (!this.userId || !this.token) {
      this.errorMessage = 'Invalid or missing recovery link.';
    }
  }

  // ====== toggle del ojito "Show / Hide" ======
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // ====== enviar nueva contraseña al backend ======
  updatePassword(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.userId || !this.token) {
      this.errorMessage = 'Invalid recovery link.';
      return;
    }

    if (!this.newPassword || !this.confirmPassword) {
      this.errorMessage = 'Please fill in both password fields.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    if (this.newPassword.length < 8) {
      this.errorMessage = 'Password must be at least 8 characters long.';
      return;
    }

    const payload: ResetPasswordRequest = {
      userId: this.userId,
      token: this.token,
      newPassword: this.newPassword,
    };

    this.loading = true;

    this.authService.resetPassword(payload).subscribe({
      next: (res) => {
        this.loading = false;
        this.successMessage = res.message || 'Password updated successfully. You can now log in.';
        // opcional: redirigir al login después de unos segundos
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Error updating password. Try again later.';
      },
    });
  }

  // ====== botón Cancel ======
  backToLogin(): void {
    this.router.navigate(['/login']);
  }
}
