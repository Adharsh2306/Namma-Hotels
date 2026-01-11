import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Hotel } from '../../models/hotel.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private favoritesSubject = new BehaviorSubject<number[]>([]);
  favorites$ = this.favoritesSubject.asObservable();

  constructor(private snackBar: MatSnackBar) {
    this.loadFavorites();
  }

  private loadFavorites() {
    const stored = localStorage.getItem('favorites');
    if (stored) {
      this.favoritesSubject.next(JSON.parse(stored));
    }
  }

  toggleFavorite(hotelId: number) {
    const current = this.favoritesSubject.value;
    let updated: number[];
    
    if (current.includes(hotelId)) {
      updated = current.filter(id => id !== hotelId);
      this.snackBar.open('Removed from Favorites', 'Close', { duration: 2000 });
    } else {
      updated = [...current, hotelId];
      this.snackBar.open('Added to Favorites', 'Close', { duration: 2000 });
    }

    this.favoritesSubject.next(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  }

  isFavorite(hotelId: number): boolean {
    return this.favoritesSubject.value.includes(hotelId);
  }
}
