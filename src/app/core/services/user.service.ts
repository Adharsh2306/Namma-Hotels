import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private dataPath = 'assets/data';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.dataPath}/users.json`);
  }

  getUserById(id: number): Observable<User | undefined> {
     return this.getUsers().pipe(
         map(users => users.find(u => u.id === id))
     );
  }
}
