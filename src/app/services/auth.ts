import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Preferences } from '@capacitor/preferences';

export interface AuthResponse {
  idToken: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
  localId: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private idToken: string | null = null;
  private uid: string | null = null;

  constructor(private http: HttpClient) {
    this.loadStoredAuth();
  }

  private async loadStoredAuth(): Promise<void> {
    const tokenResult = await Preferences.get({ key: 'idToken' });
    const uidResult = await Preferences.get({ key: 'uid' });
    this.idToken = tokenResult.value;
    this.uid = uidResult.value;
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

  private saveAuthData(res: AuthResponse): void {
    this.idToken = res.idToken;
    this.uid = res.localId;
    Preferences.set({ key: 'idToken', value: res.idToken });
    Preferences.set({ key: 'uid', value: res.localId });
  }

  async logout(): Promise<void> {
    this.idToken = null;
    this.uid = null;
    await Preferences.remove({ key: 'idToken' });
    await Preferences.remove({ key: 'uid' });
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