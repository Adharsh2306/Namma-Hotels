import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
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
  }

  addRoom() {
    if (this.roomForm.valid) {
      const newRoom: Room = {
        id: Math.floor(Math.random() * 10000),
        ...this.roomForm.value
      };
      console.log('Adding room:', newRoom);
      this.snackBar.open('Room Added (Mock)', 'Close', { duration: 3000 });
      this.roomForm.reset({ hotelId: 1, type: 'standard', price: 100, isAvailable: true, isDiscounted: false });
    }
  }
}
