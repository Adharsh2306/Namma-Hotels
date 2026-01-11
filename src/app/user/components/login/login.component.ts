import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone: false
})
export class LoginComponent {
  credentials = {
    username: '',
    password: ''
  };
  
  signupData = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  onLoginSubmit() {
    this.authService.login(this.credentials.username, this.credentials.password)
      .subscribe(success => {
        if (success) {
          this.snackBar.open('Login Successful!', 'Close', { duration: 3000 });
          this.router.navigate(['/dashboard']);
        } else {
          this.snackBar.open('Invalid credentials', 'Close', { duration: 3000 });
        }
      });
  }

  onSignupSubmit() {
    if (this.signupData.password !== this.signupData.confirmPassword) {
      this.snackBar.open('Passwords do not match', 'Close', { duration: 3000 });
      return;
    }
    // Mock Signup
    this.snackBar.open('Sign up successful! Please login.', 'Close', { duration: 3000 });
    // Switch to login tab or reset form (Logic to switch tab would require viewchild or variable, simpler to just notify)
  }
}