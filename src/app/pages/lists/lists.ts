import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonContent, IonInput, IonButton, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, trashOutline, folderOpenOutline } from 'ionicons/icons';
import { ListsService, CustomList } from '../../services/lists';
import { Header } from '../../shared/header/header';

@Component({
  selector: 'app-lists',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule, Header,
    IonContent, IonInput, IonButton, IonIcon,
    IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent
  ],
  templateUrl: './lists.html',
  styleUrl: './lists.css',
})
export class Lists implements OnInit {

  newListName = '';
  isLoading = true;

  constructor(
    public listsService: ListsService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ addOutline, trashOutline, folderOpenOutline });
  }

  ngOnInit() {
    this.listsService.loadLists(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    });
  }

  createList() {
    if (this.newListName.trim() === '') return;

    this.listsService.createList(this.newListName, () => {
      this.newListName = '';
      this.cdr.detectChanges();
    });
  }

  deleteList(list: CustomList) {
    this.listsService.deleteList(list.id, () => this.cdr.detectChanges());
  }

  albumCount(list: CustomList): number {
    return list.albums ? Object.keys(list.albums).length : 0;
  }
}