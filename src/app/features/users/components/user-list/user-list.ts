import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../../../core/services/user';
import { User } from '../../../../core/models/user.model';
import { HeaderComponent } from '../../../../shared/components/header/header';
import { LoadingSpinner } from '../../../../shared/components/loading-spinner/loading-spinner';
import { UserForm } from '../user-form/user-form';
import { SidebarComponent } from '../../../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, HeaderComponent, LoadingSpinner, UserForm, SidebarComponent],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  private userService = inject(UserService);
  private router = inject(Router);

  users: User[] = [];
  loading = false;
  showForm = false;
  editingUser: User | null = null;

  total = 0;
  page = 1;
  pageSize = 10;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(page: number = this.page): void {
    this.loading = true;
    this.userService.getUsers(page, this.pageSize).subscribe({
      next: (response) => {
        this.users = response.data ?? [];
        this.total = response.totalItems;
        this.page = response.page;
        this.pageSize = response.pageSize;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.loading = false;
      },
    });
  }

  openCreateForm(): void {
    this.editingUser = null;
    this.showForm = true;
  }

  openEditForm(user: User): void {
    this.editingUser = user;
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingUser = null;
  }

  onUserSaved(): void {
    this.closeForm();
    this.loadUsers();
  }

  deleteUser(user: User): void {
    if (confirm(`Are you sure you want to delete ${user.name}?`)) {
      this.userService.deleteUser(user.id!).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (err) => {
          console.error('Error deleting user:', err);
          alert('Failed to delete user');
        },
      });
    }
  }
}
