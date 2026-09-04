import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heartOutline, heart, arrowBackOutline } from 'ionicons/icons';
import { AlbumService, Album } from '../../services/albums';
import { WishlistService } from '../../services/wishlist';
import { Header } from '../../shared/header/header';

@Component({
  selector: 'app-album-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, Header, IonContent, IonButton, IonIcon],
  templateUrl: './album-detail.html',
  styleUrl: './album-detail.css',
})
export class AlbumDetail implements OnInit {

  album: Album | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private albumService: AlbumService,
    public wishlistService: WishlistService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ heartOutline, heart, arrowBackOutline });
  }

  ngOnInit() {
    const albumId = this.route.snapshot.paramMap.get('id');

    this.wishlistService.loadWishlist(() => this.cdr.detectChanges());

    if (!albumId) {
      this.errorMessage = 'Album nije pronađen.';
      this.isLoading = false;
      return;
    }

    this.albumService.getAlbums().subscribe({
      next: (albums) => {
        this.album = albums.find(a => a.id === albumId) || null;
        this.isLoading = false;
        if (!this.album) {
          this.errorMessage = 'Album nije pronađen.';
        }
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Greška pri učitavanju albuma.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  toggleWishlist() {
    if (!this.album) return;

    if (this.wishlistService.isInWishlist(this.album)) {
      this.wishlistService.removeFromWishlist(this.album, () => this.cdr.detectChanges());
    } else {
      this.wishlistService.addToWishlist(this.album, () => this.cdr.detectChanges());
    }
  }
}