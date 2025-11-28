// src/app/core/services/auth.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import {
  AuthUser,
  LoginRequest,
  LoginResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
} from '../models/auth.model';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    const token = this.getToken();
    if (token) {
      this.validateToken();
    }
  }

  private apiUrl = `${environment.apiUrl}/users`;

  //constructor(private http: HttpClient) {}

  // 🔹 Enviar correo para recuperar contraseña
  forgotPassword(email: string): Observable<ApiResponse<any>> {
    const body: ForgotPasswordRequest = {
      email,
      resetBaseUrl: 'http://localhost:4200/recover-password',
    };

    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/forgot-password`, body);
  }

  // ================== AUTH BÁSICO ==================

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, credentials).pipe(
      tap((response) => {
        this.setToken(response.token);
        this.currentUserSubject.next(response.user);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  private validateToken(): void {
    this.http.get<AuthUser>(`${environment.apiUrl}/auth/me`).subscribe({
      next: (user) => this.currentUserSubject.next(user),
      error: () => this.logout(),
    });
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  // ============ RECUPERACIÓN DE CONTRASEÑA ============

  /**
   * Envía correo con link de recuperación.
   * El backend construye el enlace usando resetBaseUrl.
   */
  sendRecoveryLink(email: string) {
    const payload: ForgotPasswordRequest = {
      email,
      resetBaseUrl: `${window.location.origin}/recover-password`,
      // Ej: http://localhost:4200/recover-password
    };

    return this.http.post<ApiResponse<null>>(
      `${environment.apiUrl}/users/forgot-password`,
      payload
    );
  }

  /**
   * Envía el nuevo password + userId + token al backend.
   */
  resetPassword(payload: ResetPasswordRequest) {
    return this.http.post<ApiResponse<null>>(`${environment.apiUrl}/users/reset-password`, payload);
  }

  changePassword(payload: ChangePasswordRequest): Observable<ApiResponse<null>> {
    return this.http.post<ApiResponse<null>>(
      `${environment.apiUrl}/users/change-password`,
      payload
    );
  }
}
