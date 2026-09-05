import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IonContent, IonInput, IonButton, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, trashOutline, arrowBackOutline, createOutline, checkmarkOutline, closeOutline } from 'ionicons/icons';
import { ListsService, CustomList } from '../../services/lists';
import { Album } from '../../services/albums';
import { Header } from '../../shared/header/header';

@Component({
  selector: 'app-list-detail',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule, Header,
    IonContent, IonInput, IonButton, IonIcon,
    IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent
  ],
  templateUrl: './list-detail.html',
  styleUrl: './list-detail.css',
})
export class ListDetail implements OnInit {

  listId: string = '';
  list: CustomList | undefined;
  isLoading = true;

  newTitle = '';
  newArtist = '';
  newGenre = '';

  editingAlbumId: string | null = null;
  editTitle = '';
  editArtist = '';
  editGenre = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public listsService: ListsService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ addOutline, trashOutline, arrowBackOutline, createOutline, checkmarkOutline, closeOutline });
  }

  ngOnInit() {
    this.listId = this.route.snapshot.paramMap.get('id') || '';

    this.listsService.loadLists(() => {
      this.list = this.listsService.getListsLocal().find(l => l.id === this.listId);
      this.isLoading = false;
      this.cdr.detectChanges();
    });
  }

  listAlbums(): Album[] {
    if (!this.list || !this.list.albums) return [];
    return Object.keys(this.list.albums).map(key => ({
      ...(this.list!.albums![key]),
      id: key
    }));
  }

  trackByAlbumId(index: number, album: Album): string {
  return album.id;
}

  addCustomAlbum() {
    if (this.newTitle.trim() === '' || this.newArtist.trim() === '' || this.newGenre.trim() === '') return;

    this.listsService.addCustomAlbum(this.listId, this.newTitle, this.newArtist, this.newGenre, () => {
      this.newTitle = '';
      this.newArtist = '';
      this.newGenre = '';
      this.cdr.detectChanges();
    });
  }

  removeAlbum(albumId: string) {
    this.listsService.removeAlbumFromList(this.listId, albumId, () => this.cdr.detectChanges());
  }

  startEdit(album: Album) {
    this.editingAlbumId = album.id;
    this.editTitle = album.title;
    this.editArtist = album.artist;
    this.editGenre = album.genre;
  }

  cancelEdit() {
    this.editingAlbumId = null;
  }

  saveEdit(albumId: string) {
    if (this.editTitle.trim() === '' || this.editArtist.trim() === '' || this.editGenre.trim() === '') return;

    this.listsService.updateAlbumInList(this.listId, albumId, this.editTitle, this.editArtist, this.editGenre, () => {
      this.editingAlbumId = null;
      this.cdr.detectChanges();
    });
  }

  deleteList() {
    this.listsService.deleteList(this.listId, () => {
      this.router.navigate(['/lists']);
    });
  }
}