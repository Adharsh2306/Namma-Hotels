import { Component, OnInit } from '@angular/core';
import { Observable, switchMap, of } from 'rxjs';
import { Booking } from '../../models/booking.model';
import { BookingService } from '../../core/services/booking.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-user-dashboard-container',
  templateUrl: './user-dashboard.container.html',
  styleUrl: './user-dashboard.container.scss',
  standalone: false
})
export class UserDashboardContainerComponent implements OnInit {
  bookings$!: Observable<Booking[]>;

  constructor(
    private bookingService: BookingService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.bookings$ = this.authService.getCurrentUser().pipe(
      switchMap(user => {
        if (user) {
          return this.bookingService.getBookingsByUserId(user.id);
        }
        return of([]);
      })
    );
  }
}
