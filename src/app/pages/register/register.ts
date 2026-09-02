import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
})
export class Register {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  register() {
    this.errorMessage = '';

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Lozinke se ne poklapaju.';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Lozinka mora imati bar 6 karaktera.';
      return;
    }

    this.isLoading = true;

    this.authService.register(this.email, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/albums']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = this.mapError(err.error?.error?.message);
        this.cdr.detectChanges();
      }
    });
  }

  private mapError(code: string): string {
    switch (code) {
      case 'EMAIL_EXISTS':
        return 'Nalog sa ovim emailom već postoji.';
      case 'INVALID_EMAIL':
        return 'Email nije validan.';
      case 'WEAK_PASSWORD':
        return 'Lozinka je previše slaba (minimum 6 karaktera).';
      default:
        return 'Došlo je do greške. Pokušaj ponovo.';
    }
  }
}