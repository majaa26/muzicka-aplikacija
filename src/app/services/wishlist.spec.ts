import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private wishlist: any[] = [];

  getWishlist() {
    return this.wishlist;
  }

  add(album: any) {
    if (!this.wishlist.find(a => a.id === album.id)) {
      this.wishlist.push(album);
    }
  }

  remove(album: any) {
    this.wishlist = this.wishlist.filter(a => a.id !== album.id);
  }
}
