import { Component, OnInit } from '@angular/core';
import { Observable, switchMap, of, combineLatest, map } from 'rxjs';
import { Booking } from '../../models/booking.model';
import { Hotel } from '../../models/hotel.model';
import { BookingService } from '../../core/services/booking.service';
import { AuthService } from '../../core/services/auth.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { HotelService } from '../../core/services/hotel.service';

@Component({
  selector: 'app-user-dashboard-container',
  templateUrl: './user-dashboard.container.html',
  styleUrl: './user-dashboard.container.scss',
  standalone: false
})
export class UserDashboardContainerComponent implements OnInit {
  bookings$!: Observable<Booking[]>;
  favorites$!: Observable<Hotel[]>;

  constructor(
    private bookingService: BookingService,
    private authService: AuthService,
    private wishlistService: WishlistService,
    private hotelService: HotelService
  ) {}

  ngOnInit() {
    this.bookings$ = this.authService.currentUser$.pipe(
      switchMap(user => {
        if (user) {
          return this.bookingService.getBookingsByUserId(user.id);
        }
        return of([]);
      })
    );

    this.favorites$ = combineLatest([
      this.wishlistService.favorites$,
      this.hotelService.getHotels()
    ]).pipe(
      map(([ids, hotels]) => hotels.filter(h => ids.includes(h.id)))
    );
  }
}