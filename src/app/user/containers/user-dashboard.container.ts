import { Component, OnInit } from '@angular/core';
import { Observable, switchMap, of, combineLatest, map } from 'rxjs';
import { Booking } from '../../models/booking.model';
import { Hotel } from '../../models/hotel.model';
import { BookingService } from '../../core/services/booking.service';
import { AuthService } from '../../core/services/auth.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { HotelService } from '../../core/services/hotel.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-user-dashboard-container',
  templateUrl: './user-dashboard.container.html',
  styleUrl: './user-dashboard.container.scss',
  standalone: false
})
export class UserDashboardContainerComponent implements OnInit {
  bookings$!: Observable<Booking[]>;
  favorites$!: Observable<Hotel[]>;
  currentUser$!: Observable<any>;

  constructor(
    private bookingService: BookingService,
    private hotelService: HotelService,
    private authService: AuthService,
    private wishlistService: WishlistService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.currentUser$ = this.authService.currentUser$;
    
    this.bookings$ = this.authService.currentUser$.pipe(
      switchMap(user => user ? this.bookingService.getBookingsByUserId(user.id) : of([]))
    );

    this.favorites$ = combineLatest([
      this.hotelService.getHotels(),
      this.wishlistService.favorites$
    ]).pipe(
      map(([hotels, favIds]) => hotels.filter(h => favIds.includes(h.id)))
    );
  }

  cancelBooking(bookingId: number) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.bookingService.updateBookingStatus(bookingId, 'cancelled').subscribe(() => {
        this.snackBar.open('Booking Cancelled', 'Close', { duration: 3000 });
        // Refresh bookings
        this.bookings$ = this.authService.currentUser$.pipe(
          switchMap(user => user ? this.bookingService.getBookingsByUserId(user.id) : of([]))
        );
      });
    }
  }

  removeFromWishlist(hotelId: number) {
    this.wishlistService.toggleFavorite(hotelId);
  }
}