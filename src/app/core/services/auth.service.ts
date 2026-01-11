import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, map, tap } from 'rxjs';
import { User } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private dataPath = 'assets/data/users.json';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<boolean> {
    return this.http.get<any[]>(this.dataPath).pipe(
      map(users => {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
          // Remove password before setting state
          const { password, ...userWithoutPassword } = user;
          this.currentUserSubject.next(userWithoutPassword);
          return true;
        }
        return false;
      })
    );
  }

  logout(): void {
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$;
  }

  isAdmin(): boolean {
    return this.currentUserSubject.value?.isAdmin ?? false;
  }
}