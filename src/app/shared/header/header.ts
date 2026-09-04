import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { musicalNotesOutline, heartOutline, listOutline, logOutOutline } from 'ionicons/icons';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  constructor(private authService: AuthService, private router: Router) {
    addIcons({ musicalNotesOutline, heartOutline, listOutline, logOutOutline });
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/']);
  }
}