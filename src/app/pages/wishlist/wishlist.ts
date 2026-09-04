import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonIcon, IonInput } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline, heartDislikeOutline } from 'ionicons/icons';
import { WishlistService } from '../../services/wishlist';
import { Album } from '../../services/albums';
import { Header } from '../../shared/header/header';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [
    CommonModule, FormsModule, Header,
    IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonButton, IonIcon, IonInput
  ],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class WishlistComponent implements OnInit {

  constructor(
    public wishlistService: WishlistService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ trashOutline, heartDislikeOutline });
  }

  ngOnInit() {
    this.wishlistService.loadWishlist(() => this.cdr.detectChanges());
  }

  removeFromWishlist(album: Album) {
    this.wishlistService.removeFromWishlist(album, () => this.cdr.detectChanges());
  }

  saveNote(album: Album, noteValue: string) {
    this.wishlistService.updateNote(album, noteValue, () => this.cdr.detectChanges());
  }
}