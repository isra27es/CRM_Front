import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar';
import { HeaderComponent } from '../../../shared/components/header/header';
import { EmailService } from '../../../core/services/email.service';
import { UserService } from '../../../core/services/user';
import { Email, EmailStats, PaginatedEmailResponse } from '../../../core/models/email.model';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-email-list',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, SidebarComponent],
  templateUrl: './email-list.html',
  styleUrls: ['./email-list.css'],
})
export class EmailListComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private emailService = inject(EmailService);
  private userService = inject(UserService);

  // Data
  emails: Email[] = [];
  stats: EmailStats | null = null;
  selectedUser: User | null = null;
  userId: string | null = null;

  // Paginación
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  totalCount = 0;

  // Estados
  loading = false;
  error = '';
  success = '';

  // Modal de detalle
  selectedEmail: Email | null = null;
  showDetailModal = false;

  // Modal de confirmación de eliminar
  emailToDelete: Email | null = null;
  showDeleteModal = false;
  deleting = false;

  ngOnInit(): void {
    // Verificar si hay un userId en la ruta
    this.route.params.subscribe((params) => {
      this.userId = params['userId'] || null;
      if (this.userId) {
        this.loadUserData(this.userId);
        this.loadStatsByUser(this.userId);
      } else {
        this.loadStats();
      }
      this.loadEmails();
    });
  }

  private loadUserData(userId: string): void {
    this.userService.getUserById(userId).subscribe({
      next: (response) => {
        if (response.data) {
          this.selectedUser = response.data;
        }
      },
      error: (err) => {
        console.error('Error loading user:', err);
      },
    });
  }

  private loadStats(): void {
    this.emailService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
      },
      error: (err) => {
        console.error('Error loading stats:', err);
      },
    });
  }

  private loadStatsByUser(userId: string): void {
    this.emailService.getStatsByUser(userId).subscribe({
      next: (stats) => {
        this.stats = stats;
      },
      error: (err) => {
        console.error('Error loading stats:', err);
      },
    });
  }

  loadEmails(): void {
    this.loading = true;
    this.error = '';

    const request$ = this.userId
      ? this.emailService.getEmailsByUser(this.userId, this.currentPage, this.pageSize)
      : this.emailService.getEmails(this.currentPage, this.pageSize);

    request$.subscribe({
      next: (response: PaginatedEmailResponse) => {
        this.emails = response.data;
        this.totalPages = response.totalPages;
        this.totalCount = response.totalCount;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Error al cargar los correos';
        this.loading = false;
        console.error('Error loading emails:', err);
      },
    });
  }

  // Paginación
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadEmails();
    }
  }

  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }

  // Modal de detalle
  viewEmail(email: Email): void {
    this.selectedEmail = email;
    this.showDetailModal = true;
  }

  closeDetailModal(): void {
    this.showDetailModal = false;
    this.selectedEmail = null;
  }

  // Reenviar email
  resendEmail(email: Email): void {
    if (email.status !== 'Failed') return;

    this.emailService.resendEmail(email.id).subscribe({
      next: () => {
        this.success = '¡Correo reenviado exitosamente!';
        this.loadEmails();
        if (this.userId) {
          this.loadStatsByUser(this.userId);
        } else {
          this.loadStats();
        }
        setTimeout(() => (this.success = ''), 3000);
      },
      error: (err) => {
        this.error = err.error?.message || 'Error al reenviar el correo';
        setTimeout(() => (this.error = ''), 5000);
      },
    });
  }

  // Eliminar email
  confirmDelete(email: Email): void {
    this.emailToDelete = email;
    this.showDeleteModal = true;
  }

  cancelDelete(): void {
    this.showDeleteModal = false;
    this.emailToDelete = null;
  }

  deleteEmail(): void {
    if (!this.emailToDelete) return;

    this.deleting = true;
    this.emailService.deleteEmail(this.emailToDelete.id).subscribe({
      next: () => {
        this.success = '¡Correo eliminado exitosamente!';
        this.showDeleteModal = false;
        this.emailToDelete = null;
        this.deleting = false;
        this.loadEmails();
        if (this.userId) {
          this.loadStatsByUser(this.userId);
        } else {
          this.loadStats();
        }
        setTimeout(() => (this.success = ''), 3000);
      },
      error: (err) => {
        this.error = err.error?.message || 'Error al eliminar el correo';
        this.deleting = false;
        setTimeout(() => (this.error = ''), 5000);
      },
    });
  }

  // Navegación
  goToSendEmail(): void {
    if (this.userId) {
      this.router.navigate(['/send-email'], { queryParams: { userId: this.userId } });
    } else {
      this.router.navigate(['/send-email']);
    }
  }

  goToAllEmails(): void {
    this.router.navigate(['/emails']);
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }

  // Helpers
  getStatusClass(status: string): string {
    switch (status) {
      case 'Sent':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'Sent':
        return 'Enviado';
      case 'Failed':
        return 'Fallido';
      case 'Pending':
        return 'Pendiente';
      default:
        return status;
    }
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return '-';
    return new Date(date).toLocaleString('es-MX', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  truncateText(text: string, maxLength: number = 50): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  }
}
