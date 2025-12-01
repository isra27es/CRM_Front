// src/app/features/auth/components/login/login.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../../core/services/auth';
import { LoginRequest } from '../../../../core/models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  email = '';
  password = '';
  showPassword = false;

  loading = false;
  error = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit(): void {
    this.error = '';

    if (!this.email || !this.password) {
      this.error = 'Please enter your email and password.';
      return;
    }

    const body: LoginRequest = {
      email: this.email,
      password: this.password,
    };

    this.loading = true;

    this.authService.login(body).subscribe({
      next: () => {
        this.loading = false;
        // Ajusta la ruta a donde quieras entrar después del login
        this.router.navigate(['/users']);
      },
      error: () => {
        this.loading = false;
        this.error = 'Invalid email or password.';
      },
    });
  }

  goToForgotPassword(): void {
    this.router.navigate(['/forgot-password']);
  }
}
