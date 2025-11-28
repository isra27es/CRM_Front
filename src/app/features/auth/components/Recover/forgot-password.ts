import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';
import { ForgotPasswordRequest } from '../../../../core/models/auth.model';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './forgot-password.html',
})
export class ForgotPasswordComponent {
  email = '';
  loading = false;
  message = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  sendRecoveryLink() {
    this.error = '';
    this.message = '';

    if (!this.email.trim()) {
      this.error = 'Please enter your email';
      return;
    }

    this.loading = true;

    const payload: ForgotPasswordRequest = {
      email: this.email,
      // esta URL es la que usará el back para construir el link del correo
      resetBaseUrl: 'http://localhost:4200/recover-password',
    };

    this.authService.forgotPassword(this.email).subscribe({
      next: (res) => {
        this.message = res.message || 'If the email exists, we sent a recovery link.';
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Error sending recovery email.';
        this.loading = false;
      },
    });
  }

  goBack() {
    this.router.navigate(['/login']);
  }
}
