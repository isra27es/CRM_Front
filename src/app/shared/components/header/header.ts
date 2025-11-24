import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth';
//import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../core/services/theme';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  authService = inject(AuthService);
  currentUser$ = this.authService.currentUser$;
  themeService = inject(ThemeService);

  logout(): void {
    this.authService.logout();
  }
  toggleTheme(): void {
    this.themeService.toggleDarkMode();
  }

  get isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }
}
