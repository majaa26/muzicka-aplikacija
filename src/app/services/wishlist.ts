import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from './auth';
import { Album } from './albums';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private wishlist: Album[] = [];

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getBaseUrl(): string {
    const uid = this.authService.getUid();
    return `${environment.rtdbUrl}/users/${uid}/wishlist`;
  }

  private getToken(): string | null {
    return this.authService.getToken();
  }

  loadWishlist(callback?: () => void) {
    const url = `${this.getBaseUrl()}.json?auth=${this.getToken()}`;
    this.http.get<{ [key: string]: any }>(url).subscribe({
      next: (response) => {
        if (!response) {
          this.wishlist = [];
        } else {
          this.wishlist = Object.keys(response).map(key => ({
            id: key,
            ...response[key]
          }));
        }
        if (callback) callback();
      },
      error: () => {
        this.wishlist = [];
        if (callback) callback();
      }
    });
  }

  getWishlist(): Album[] {
    return this.wishlist;
  }

  isInWishlist(album: Album): boolean {
    return this.wishlist.some(a => a.id === album.id);
  }

  addToWishlist(album: Album, callback?: () => void) {
    if (this.isInWishlist(album)) return;

    const url = `${this.getBaseUrl()}/${album.id}.json?auth=${this.getToken()}`;
    const data = { title: album.title, artist: album.artist, genre: album.genre };

    this.http.put(url, data).subscribe({
      next: () => {
        this.wishlist.push(album);
        if (callback) callback();
      }
    });
  }

  removeFromWishlist(album: Album, callback?: () => void) {
    const url = `${this.getBaseUrl()}/${album.id}.json?auth=${this.getToken()}`;

    this.http.delete(url).subscribe({
      next: () => {
        this.wishlist = this.wishlist.filter(a => a.id !== album.id);
        if (callback) callback();
      }
    });
  }

  updateNote(album: Album, note: string, callback?: () => void) {
    const url = `${this.getBaseUrl()}/${album.id}.json?auth=${this.getToken()}`;
    const data = { note: note };

    this.http.patch(url, data).subscribe({
      next: () => {
        const found = this.wishlist.find(a => a.id === album.id);
        if (found) {
          found.note = note;
        }
        if (callback) callback();
      }
    });
  }
}