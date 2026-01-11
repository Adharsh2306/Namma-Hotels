import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Booking } from '../../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private dataPath = 'assets/data';

  constructor(private http: HttpClient) {}

  getBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.dataPath}/bookings.json`);
  }

  getBookingsByUserId(userId: number): Observable<Booking[]> {
    return this.getBookings().pipe(
        map(bookings => bookings.filter(b => b.userId === userId))
    );
  }

  createBooking(booking: Booking): Observable<Booking> {
    console.log('Mock create booking:', booking);
    return of(booking);
  }

  deleteBooking(id: number): Observable<boolean> {
    console.log('Mock delete booking:', id);
    return of(true);
  }

  updateBookingStatus(id: number, status: string): Observable<boolean> {
    console.log('Mock update booking status:', id, status);
    return of(true);
  }
}
