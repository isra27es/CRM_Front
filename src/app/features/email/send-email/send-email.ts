import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar';
import { HeaderComponent } from '../../../shared/components/header/header';
import { User } from '../../../core/models/user.model';
import { UserService } from '../../../core/services/user';
import { EmailService } from '../../../core/services/email.service';

@Component({
  selector: 'app-send-email',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, SidebarComponent],
  templateUrl: './send-email.html',
  styleUrls: ['./send-email.css'],
})
export class SendEmailComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private emailService = inject(EmailService);
  private userService = inject(UserService);

  emailData = {
    to: '',
    subject: '',
    body: '',
  };

  // Para enviar a usuario del sistema
  selectedUserId: string | null = null;
  selectedUser: User | null = null;
  users: User[] = [];
  showUserSelector = false;
  searchQuery = '';
  filteredUsers: User[] = [];

  loading = false;
  loadingUsers = false;
  success = false;
  error = '';

  ngOnInit(): void {
    // Verificar si viene un userId en los query params
    this.route.queryParams.subscribe((params) => {
      const userId = params['userId'];
      if (userId) {
        this.selectedUserId = userId;
        this.loadUserData(userId);
      }
    });

    // Cargar lista de usuarios para el selector
    this.loadUsers();
  }

  private loadUserData(userId: string): void {
    this.userService.getUserById(userId).subscribe({
      next: (response) => {
        if (response.data) {
          this.selectedUser = response.data;
          if (this.selectedUser?.email) {
            this.emailData.to = this.selectedUser.email;
          }
        }
      },
      error: (err) => {
        console.error('Error loading user:', err);
      },
    });
  }

  private loadUsers(): void {
    this.loadingUsers = true;
    this.userService.getUsers(1, 100).subscribe({
      next: (response) => {
        this.users = response.data;
        this.filteredUsers = this.users;
        this.loadingUsers = false;
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.loadingUsers = false;
      },
    });
  }

  filterUsers(): void {
    if (!this.searchQuery.trim()) {
      this.filteredUsers = this.users;
      return;
    }

    const query = this.searchQuery.toLowerCase();
    this.filteredUsers = this.users.filter(
      (user) => user.name.toLowerCase().includes(query) || user.email?.toLowerCase().includes(query)
    );
  }

  selectUser(user: User): void {
    this.selectedUser = user;
    this.selectedUserId = user.id ?? null;
    this.emailData.to = user.email || '';
    this.showUserSelector = false;
    this.searchQuery = '';
  }

  clearSelectedUser(): void {
    this.selectedUser = null;
    this.selectedUserId = null;
    this.emailData.to = '';
  }

  toggleUserSelector(): void {
    this.showUserSelector = !this.showUserSelector;
    if (this.showUserSelector) {
      this.filteredUsers = this.users;
      this.searchQuery = '';
    }
  }

  onSubmit(): void {
    // Validación
    if (!this.emailData.to || !this.emailData.subject || !this.emailData.body) {
      this.error = 'Por favor completa todos los campos';
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.emailData.to)) {
      this.error = 'Por favor ingresa un email válido';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    // Si hay un usuario seleccionado, usar el endpoint específico
    if (this.selectedUserId) {
      this.emailService
        .sendEmailToUser({
          usuarioId: this.selectedUserId,
          subject: this.emailData.subject,
          body: this.emailData.body,
        })
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      // Enviar a email libre
      this.emailService.sendEmail(this.emailData).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.success = true;
    this.loading = false;

    // Limpiar formulario después de 3 segundos
    setTimeout(() => {
      this.emailData = { to: '', subject: '', body: '' };
      this.selectedUser = null;
      this.selectedUserId = null;
      this.success = false;
    }, 3000);
  }

  private handleError(err: any): void {
    this.loading = false;
    this.error = err.error?.message || err.error?.error || 'Error al enviar el correo';
    console.error('Error sending email:', err);
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }

  goToEmailHistory(): void {
    if (this.selectedUserId) {
      this.router.navigate(['/emails/user', this.selectedUserId]);
    } else {
      this.router.navigate(['/emails']);
    }
  }
}
