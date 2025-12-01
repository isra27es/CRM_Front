import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Email,
  SendEmailDto,
  SendEmailToUserDto,
  PaginatedEmailResponse,
  EmailStats,
  EmailApiResponse,
} from '../models/email.model';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/emails`;

  // Obtener todos los emails con paginación
  getEmails(page: number = 1, pageSize: number = 10): Observable<PaginatedEmailResponse> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<PaginatedEmailResponse>(this.apiUrl, { params });
  }

  // Obtener email por ID
  getEmailById(id: string): Observable<Email> {
    return this.http.get<Email>(`${this.apiUrl}/${id}`);
  }

  // Obtener emails por usuario
  getEmailsByUser(
    usuarioId: string,
    page: number = 1,
    pageSize: number = 10
  ): Observable<PaginatedEmailResponse> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<PaginatedEmailResponse>(`${this.apiUrl}/user/${usuarioId}`, { params });
  }

  // Enviar email a cualquier dirección
  sendEmail(dto: SendEmailDto): Observable<EmailApiResponse<Email>> {
    return this.http.post<EmailApiResponse<Email>>(`${this.apiUrl}/send`, dto);
  }

  // Enviar email a un usuario del sistema
  sendEmailToUser(dto: SendEmailToUserDto): Observable<EmailApiResponse<Email>> {
    return this.http.post<EmailApiResponse<Email>>(`${this.apiUrl}/send-to-user`, dto);
  }

  // Reenviar email fallido
  resendEmail(id: string): Observable<EmailApiResponse<Email>> {
    return this.http.post<EmailApiResponse<Email>>(`${this.apiUrl}/resend/${id}`, {});
  }

  // Eliminar email del historial
  deleteEmail(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }

  // Obtener estadísticas generales
  getStats(): Observable<EmailStats> {
    return this.http.get<EmailStats>(`${this.apiUrl}/stats`);
  }

  // Obtener estadísticas por usuario
  getStatsByUser(usuarioId: string): Observable<EmailStats> {
    return this.http.get<EmailStats>(`${this.apiUrl}/stats/user/${usuarioId}`);
  }
}
