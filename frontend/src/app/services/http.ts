import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root',
})
export class HttpService {

  baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient, private auth: AuthService) { }

  private getHeaders() {
    const token = this.auth.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    });
  }

  post(url: string, data: any) {
    return this.http.post(this.baseUrl + url, data, { headers: this.getHeaders() });
  }

  get(url: string) {
    return this.http.get(this.baseUrl + url, { headers: this.getHeaders() });
  }

  put(url: string, data: any) {
    return this.http.put(this.baseUrl + url, data, { headers: this.getHeaders() });
  }

  delete(url: string) {
    return this.http.delete(this.baseUrl + url, { headers: this.getHeaders() });
  }
}