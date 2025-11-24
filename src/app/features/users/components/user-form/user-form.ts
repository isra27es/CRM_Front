import { Component, EventEmitter, Input, Output, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../../core/services/user';
import { User, UserRole, UserStatus } from '../../../../core/models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  private userService = inject(UserService);

  @Input() user: User | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  formData: User = {
    name: '',
    email: '',
    role: UserRole.User,
    status: UserStatus.Active,
  };

  loading = false;
  error = '';

  roles = Object.values(UserRole);
  statuses = Object.values(UserStatus);

  ngOnInit(): void {
    if (this.user) {
      this.formData = { ...this.user };
    }
  }

  onSubmit(): void {
    if (!this.formData.name || !this.formData.email) {
      this.error = 'Please fill in all required fields';
      return;
    }

    this.loading = true;
    this.error = '';

    const request = this.user?.id
      ? this.userService.updateUser(this.user.id, this.formData)
      : this.userService.createUser(this.formData);

    request.subscribe({
      next: () => {
        this.saved.emit();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to save user';
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      },
    });
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
