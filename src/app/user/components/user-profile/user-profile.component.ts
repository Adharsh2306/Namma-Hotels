import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss',
  standalone: false
})
export class UserProfileComponent implements OnInit {
  profileForm: FormGroup;
  currentUser: User | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.profileForm = this.fb.group({
      username: [{ value: '', disabled: true }, Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^\+?[\d\s-]{10,}$/)]],
      preferences: this.fb.group({
        smoking: [false],
        highFloor: [false],
        newsletter: [true]
      })
    });
  }

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.profileForm.patchValue({
          username: user.username,
          email: user.email,
          phone: user.phone || '',
          preferences: {
            smoking: user.preferences?.smoking || false,
            highFloor: user.preferences?.highFloor || false,
            newsletter: user.preferences?.newsletter || true
          }
        });
      }
    });
  }

  onSubmit() {
    if (this.profileForm.valid && this.currentUser) {
      this.loading = true;
      const formValue = this.profileForm.getRawValue();
      
      const updatedUser: User = {
        ...this.currentUser,
        email: formValue.email,
        phone: formValue.phone,
        preferences: formValue.preferences
      };

      // Simulate API delay
      setTimeout(() => {
        this.authService.updateProfile(updatedUser).subscribe(() => {
          this.snackBar.open('Profile updated successfully!', 'Close', { duration: 3000 });
          this.loading = false;
        });
      }, 1000);
    }
  }
}
