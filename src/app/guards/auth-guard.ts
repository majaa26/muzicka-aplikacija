import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';
import { Preferences } from '@capacitor/preferences';

export const authGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const tokenResult = await Preferences.get({ key: 'idToken' });

  if (tokenResult.value) {
    return true;
  }

  router.navigate(['/']);
  return false;
};