import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from './auth';
import { Album } from './albums';

export interface CustomList {
  id: string;
  name: string;
  albums?: { [key: string]: Album };
}

@Injectable({
  providedIn: 'root'
})
export class ListsService {

  private lists: CustomList[] = [];

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getBaseUrl(): string {
    const uid = this.authService.getUid();
    return `${environment.rtdbUrl}/users/${uid}/lists`;
  }

  private getToken(): string | null {
    return this.authService.getToken();
  }

  getListsLocal(): CustomList[] {
    return this.lists;
  }

  loadLists(callback?: () => void) {
    const url = `${this.getBaseUrl()}.json?auth=${this.getToken()}`;
    this.http.get<{ [key: string]: any }>(url).subscribe({
      next: (response) => {
        if (!response) {
          this.lists = [];
        } else {
          this.lists = Object.keys(response).map(key => ({
            id: key,
            name: response[key].name,
            albums: response[key].albums || {}
          }));
        }
        if (callback) callback();
      },
      error: () => {
        this.lists = [];
        if (callback) callback();
      }
    });
  }

  createList(name: string, callback?: (newList: CustomList) => void) {
    const url = `${this.getBaseUrl()}.json?auth=${this.getToken()}`;
    const data = { name: name };

    this.http.post<{ name: string }>(url, data).subscribe({
      next: (response) => {
        const newList: CustomList = { id: response.name, name: name, albums: {} };
        this.lists.push(newList);
        if (callback) callback(newList);
      }
    });
  }

  deleteList(listId: string, callback?: () => void) {
    const url = `${this.getBaseUrl()}/${listId}.json?auth=${this.getToken()}`;

    this.http.delete(url).subscribe({
      next: () => {
        this.lists = this.lists.filter(l => l.id !== listId);
        if (callback) callback();
      }
    });
  }

  addAlbumToList(listId: string, album: Album, callback?: () => void) {
    const url = `${this.getBaseUrl()}/${listId}/albums/${album.id}.json?auth=${this.getToken()}`;
    const data = { title: album.title, artist: album.artist, genre: album.genre };

    this.http.put(url, data).subscribe({
      next: () => {
        const list = this.lists.find(l => l.id === listId);
        if (list) {
          if (!list.albums) list.albums = {};
          list.albums[album.id] = { id: album.id, title: album.title, artist: album.artist, genre: album.genre };
        }
        if (callback) callback();
      }
    });
  }

  removeAlbumFromList(listId: string, albumId: string, callback?: () => void) {
    const url = `${this.getBaseUrl()}/${listId}/albums/${albumId}.json?auth=${this.getToken()}`;

    this.http.delete(url).subscribe({
      next: () => {
        const list = this.lists.find(l => l.id === listId);
        if (list && list.albums) {
          delete list.albums[albumId];
        }
        if (callback) callback();
      }
    });
  }

  isAlbumInList(listId: string, albumId: string): boolean {
    const list = this.lists.find(l => l.id === listId);
    return !!(list?.albums && list.albums[albumId]);
  }
  addCustomAlbum(listId: string, title: string, artist: string, genre: string, callback?: (album: Album) => void) {
  const url = `${this.getBaseUrl()}/${listId}/albums.json?auth=${this.getToken()}`;
  const data = { title, artist, genre };

  this.http.post<{ name: string }>(url, data).subscribe({
    next: (response) => {
      const newAlbum: Album = { id: response.name, title, artist, genre };
      const list = this.lists.find(l => l.id === listId);
      if (list) {
        if (!list.albums) list.albums = {};
        list.albums[newAlbum.id] = newAlbum;
      }
      if (callback) callback(newAlbum);
    }
  });
}

updateAlbumInList(listId: string, albumId: string, title: string, artist: string, genre: string, callback?: () => void) {
  const url = `${this.getBaseUrl()}/${listId}/albums/${albumId}.json?auth=${this.getToken()}`;
  const data = { title, artist, genre };

  this.http.put(url, data).subscribe({
    next: () => {
      const list = this.lists.find(l => l.id === listId);
      if (list && list.albums && list.albums[albumId]) {
        list.albums[albumId] = { id: albumId, title, artist, genre };
      }
      if (callback) callback();
    }
  });
}
}
