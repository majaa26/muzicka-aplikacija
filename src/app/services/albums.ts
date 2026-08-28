import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth';

export interface Album {
  id: string;
  title: string;
  artist: string;
  genre: string;
}

@Injectable({
  providedIn: 'root'
})
export class AlbumService {

  constructor(private http: HttpClient, private authService: AuthService) {}

  getAlbums(): Observable<Album[]> {
    const token = this.authService.getToken();
  const url = `${environment.rtdbUrl}/albums.json?auth=${token}`;
  console.log('URL poziva:', url);

  return this.http.get<{ [key: string]: any }>(url).pipe(
    map(response => {
      console.log('RAW response u servisu:', response);
      if (!response) return [];
      return Object.keys(response).map(key => ({
        id: key,
        ...response[key]
      }));
    })
  );
  }
}