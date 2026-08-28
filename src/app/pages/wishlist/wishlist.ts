import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishlistService } from '../../services/wishlist';
import { Album } from '../../services/albums';
import { Header } from '../../shared/header/header';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, Header],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class WishlistComponent implements OnInit {

  constructor(
    public wishlistService: WishlistService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.wishlistService.loadWishlist(() => this.cdr.detectChanges());
  }

  removeFromWishlist(album: Album) {
    this.wishlistService.removeFromWishlist(album, () => this.cdr.detectChanges());
  }
}