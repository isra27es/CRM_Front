import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar';
import { HeaderComponent } from '../../../shared/components/header/header';

@Component({
  selector: 'app-send-email',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, SidebarComponent],
  templateUrl: './send-email.html',
  styleUrls: ['./send-email.css'],
})
export class SendEmailComponent {
  private router = inject(Router);

  emailData = {
    to: '',
    subject: '',
    message: '',
  };

  loading = false;
  success = false;
  error = '';

  onSubmit(): void {
    if (!this.emailData.to || !this.emailData.subject || !this.emailData.message) {
      this.error = 'Please fill in all fields';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    // Simular envío de email (reemplazar con tu servicio real)
    setTimeout(() => {
      this.success = true;
      this.loading = false;

      // Limpiar formulario después de 2 segundos
      setTimeout(() => {
        this.emailData = { to: '', subject: '', message: '' };
        this.success = false;
      }, 2000);
    }, 1500);
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}
