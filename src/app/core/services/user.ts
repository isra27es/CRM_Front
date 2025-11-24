import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, UserCreateDto, UserRole, UserStatus, UserUpdateDto } from '../models/user.model';
import { ApiResponse, PaginatedResponse } from '../models/api-response.model';
//import { environment } from 'src/environments/environment';
//import { User, UserCreateDto, UserUpdateDto } from '../models/user.models';
//import { ApiResponse, PaginatedResponse } from '../models/api.models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/users`;

  getUsers(page: number = 1, pageSize: number = 10): Observable<PaginatedResponse<User>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<PaginatedResponse<User>>(this.apiUrl, { params });
  }

  getUserById(id: string): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(`${this.apiUrl}/${id}`);
  }

  createUser(user: UserCreateDto): Observable<ApiResponse<User>> {
    return this.http.post<ApiResponse<User>>(this.apiUrl, user);
  }

  updateUser(id: string, user: UserUpdateDto): Observable<ApiResponse<User>> {
    return this.http.put<ApiResponse<User>>(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: string): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  searchUsers(query: string): Observable<ApiResponse<User[]>> {
    const params = new HttpParams().set('q', query);
    return this.http.get<ApiResponse<User[]>>(`${this.apiUrl}/search`, { params });
  }
}
