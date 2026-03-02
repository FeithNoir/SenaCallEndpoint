import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user.interface';
import { ApiResponse } from '../interfaces/api-response.interface';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
private readonly http = inject(HttpClient);

  // Cambia esta URL por tu proxy local (Node.js) o el proxy que elijas
  private readonly BASE_URL = 'https://escueladecapacitacionpetrolera.edu.co/sena/';
  private readonly API_KEY = 'abcd-1234-efgh-5678';
  private readonly USER_ID = '1';

  getPublicUsers(): Observable<ApiResponse[]> {
    return this.http.get<ApiResponse[]>(`${this.BASE_URL}api.php`);
  }

  getPublicUserById(id: number | string): Observable<User> {
    return this.http.get<User>(`${this.BASE_URL}api.php?id=${id}`);
  }

  getProtectedUsers(): Observable<ApiResponse[]> {
    const headers = this.buildAuthHeaders();
    return this.http.get<ApiResponse[]>(`${this.BASE_URL}api2.php`, { headers });
  }

  getProtectedUserById(id: number | string): Observable<User> {
    const headers = this.buildAuthHeaders();
    return this.http.get<User>(`${this.BASE_URL}api2.php/${id}`, { headers });
  }

  private buildAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      'X-API-KEY': this.API_KEY,
      'X-USER-ID': this.USER_ID,
    });
  }
}
