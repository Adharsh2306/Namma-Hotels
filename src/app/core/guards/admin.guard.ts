import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

export const AdminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  if (authService.isAdmin()) {
    return true;
  } else {
    snackBar.open('Access Denied: Admin only area', 'Close', { duration: 3000 });
    router.navigate(['/hotels']);
    return false;
  }
};
