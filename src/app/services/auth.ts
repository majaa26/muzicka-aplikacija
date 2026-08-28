import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface AuthResponse {
  idToken: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
  localId: string; // ovo je uid korisnika
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private idToken: string | null = null;
  private uid: string | null = null;

  constructor(private http: HttpClient) {
    // pri startu app-a, pokušaj da učitaš token iz localStorage
    this.idToken = localStorage.getItem('idToken');
    this.uid = localStorage.getItem('uid');
  }

  register(email: string, password: string): Observable<AuthResponse> {
    const url = `${environment.firebaseAuthUrl}:signUp?key=${environment.firebaseApiKey}`;
    return this.http.post<AuthResponse>(url, {
      email,
      password,
      returnSecureToken: true
    }).pipe(
      tap(res => this.saveAuthData(res))
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    const url = `${environment.firebaseAuthUrl}:signInWithPassword?key=${environment.firebaseApiKey}`;
    return this.http.post<AuthResponse>(url, {
      email,
      password,
      returnSecureToken: true
    }).pipe(
      tap(res => this.saveAuthData(res))
    );
  }

  logout(): void {
    this.idToken = null;
    this.uid = null;
    localStorage.removeItem('idToken');
    localStorage.removeItem('uid');
  }

  private saveAuthData(res: AuthResponse): void {
    this.idToken = res.idToken;
    this.uid = res.localId;
    localStorage.setItem('idToken', res.idToken);
    localStorage.setItem('uid', res.localId);
  }

  getToken(): string | null {
    return this.idToken;
  }

  getUid(): string | null {
    return this.uid;
  }

  isLoggedIn(): boolean {
    return !!this.idToken;
  }
}