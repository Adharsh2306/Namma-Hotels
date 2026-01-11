import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Mock default user
  private currentUser: User | null = { id: 1, username: 'jdoe', email: 'jdoe@example.com', isAdmin: false };

  constructor() {}

  getCurrentUser(): Observable<User | null> {
    return of(this.currentUser);
  }

  login(user: User): void {
      this.currentUser = user;
  }

  logout(): void {
      this.currentUser = null;
  }

  isAdmin(): boolean {
      return this.currentUser?.isAdmin ?? false;
  }
}
