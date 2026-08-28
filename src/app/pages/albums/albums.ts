import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { WishlistService } from '../../services/wishlist';
import { AlbumService, Album } from '../../services/albums';
import { Header } from '../../shared/header/header';

@Component({
  selector: 'app-albums',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, Header],
  templateUrl: './albums.html',
  styleUrl: './albums.css',
})
export class Albums implements OnInit {

  albums: Album[] = [];
  selectedGenre = 'all';
  searchTerm = '';
  isLoading = true;
  errorMessage = '';

  constructor(
    public wishlistService: WishlistService,
    private albumService: AlbumService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.wishlistService.loadWishlist(() => this.cdr.detectChanges());

    this.albumService.getAlbums().subscribe({
      next: (data) => {
        this.albums = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = 'Greška pri učitavanju albuma.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  filteredAlbums() {
    let result = this.albums;

    if (this.selectedGenre !== 'all') {
      result = result.filter(a => a.genre === this.selectedGenre);
    }

    if (this.searchTerm.trim() !== '') {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(a =>
        a.title.toLowerCase().includes(term) ||
        a.artist.toLowerCase().includes(term)
      );
    }

    return result;
  }

  toggleWishlist(album: Album) {
    if (this.wishlistService.isInWishlist(album)) {
      this.wishlistService.removeFromWishlist(album, () => this.cdr.detectChanges());
    } else {
      this.wishlistService.addToWishlist(album, () => this.cdr.detectChanges());
    }
  }
}