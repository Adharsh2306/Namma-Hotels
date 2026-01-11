import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { Booking } from '../../models/booking.model';
import { Room } from '../../models/room.model';
import { BookingService } from '../../core/services/booking.service';
import { HotelService } from '../../core/services/hotel.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-admin-panel-container',
  templateUrl: './admin-panel.container.html',
  styleUrl: './admin-panel.container.scss',
  standalone: false
})
export class AdminPanelContainerComponent implements OnInit {
  bookings$: Observable<Booking[]>;
  roomForm: FormGroup;
  rooms: Room[] = []; // Mock list for demo

  constructor(
    private bookingService: BookingService,
    private hotelService: HotelService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.bookings$ = this.bookingService.getBookings();
    this.roomForm = this.fb.group({
      hotelId: [1, Validators.required],
      type: ['standard', Validators.required],
      price: [100, [Validators.required, Validators.min(0)]],
      isAvailable: [true],
      isDiscounted: [false]
    });
  }

  ngOnInit() {
    // Load some mock rooms for the list
    this.hotelService.getRoomsByHotelId(1).subscribe(rooms => this.rooms = rooms);
  }

  addRoom() {
    if (this.roomForm.valid) {
      const newRoom: Room = {
        id: Math.floor(Math.random() * 10000),
        capacity: 2,
        size: 25,
        features: [],
        ...this.roomForm.value
      };
      this.rooms.push(newRoom);
      this.snackBar.open('Room Added (Mock)', 'Close', { duration: 3000 });
      this.roomForm.reset({ hotelId: 1, type: 'standard', price: 100, isAvailable: true, isDiscounted: false });
    }
  }

  deleteRoom(id: number) {
    this.hotelService.deleteRoom(id).subscribe(() => {
       this.rooms = this.rooms.filter(r => r.id !== id);
       this.snackBar.open('Room Deleted', 'Close', { duration: 3000 });
    });
  }

  deleteBooking(id: number) {
    this.bookingService.deleteBooking(id).subscribe(() => {
      this.bookings$ = of([]); // In a real app we'd reload the list
      this.snackBar.open('Booking Cancelled', 'Close', { duration: 3000 });
    });
  }
}