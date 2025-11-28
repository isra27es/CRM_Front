import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../../../shared/components/header/header';
import { SidebarComponent } from '../../../../shared/components/sidebar/sidebar';
import { AuthService } from '../../../../core/services/auth';
//import { ChangePasswordRequest } from '../../../../core/models/auth.model';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent, HeaderComponent],
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css'],
})
export class ChangePasswordComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  // ----------- estado del formulario -----------
  passwordData = {
    newPassword: '',
    confirmPassword: '',
  };

  showNewPassword = false;
  showConfirmPassword = false;

  loading = false;
  error = '';
  success = false;

  // ----------- helpers de UI -----------
  toggleNewPassword(): void {
    this.showNewPassword = !this.showNewPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  cancel(): void {
    if (this.loading) return;

    this.passwordData = { newPassword: '', confirmPassword: '' };
    this.error = '';
    this.success = false;

    // si quieres, regresa a users o dashboard:
    // this.router.navigate(['/users']);
  }

  // ----------- enviar cambio de contraseña -----------
  onSubmit(): void {
    this.error = '';
    this.success = false;

    const { newPassword, confirmPassword } = this.passwordData;

    if (!newPassword || !confirmPassword) {
      this.error = 'Both fields are required.';
      return;
    }

    if (newPassword !== confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }

    if (newPassword.length < 8) {
      this.error = 'Password must be at least 8 characters.';
      return;
    }

    this.loading = true;

    this.authService.changePassword({ newPassword }).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        this.error = '';
        this.passwordData = { newPassword: '', confirmPassword: '' };
      },
      error: () => {
        this.loading = false;
        this.error = 'Error updating password.';
      },
    });
  }
}
