import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../core/services/booking.service';
import { HotelService } from '../../../core/services/hotel.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { BookingConfirmDialogComponent } from '../../../shared/components/booking-confirm-dialog/booking-confirm-dialog.component';
import { Observable, of } from 'rxjs';
import { Hotel } from '../../../models/hotel.model';
import { Room } from '../../../models/room.model';
import { map, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss',
  standalone: false
})
export class BookingFormComponent implements OnInit {
  bookingForm: FormGroup;
  hotels$: Observable<Hotel[]>;
  availableRooms$: Observable<Room[]> = of([]);
  
  preselectedHotelId: number | null = null;
  preselectedRoomId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private hotelService: HotelService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.hotels$ = this.hotelService.getHotels();
    
    this.bookingForm = this.fb.group({
      hotelId: ['', Validators.required],
      roomId: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      checkIn: ['', Validators.required],
      checkOut: ['', Validators.required],
      guests: [1, [Validators.required, Validators.min(1)]]
    }, { validators: this.dateRangeValidator });

    // React to hotel selection changes to filter rooms
    this.bookingForm.get('hotelId')?.valueChanges.subscribe(hotelId => {
       if (hotelId) {
         this.availableRooms$ = this.hotelService.getRoomsByHotelId(hotelId);
         // Reset room if hotel changes
         if (this.bookingForm.get('roomId')?.value && this.preselectedHotelId !== hotelId) {
             this.bookingForm.patchValue({ roomId: '' });
         }
       } else {
         this.availableRooms$ = of([]);
       }
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.preselectedHotelId = Number(params['hotelId']) || null;
      this.preselectedRoomId = Number(params['roomId']) || null;

      if (this.preselectedHotelId) {
        this.bookingForm.patchValue({ hotelId: this.preselectedHotelId });
        // Disable hotel selection if pre-selected via URL? 
        // Or just let them change it. Let's let them change it but set initial value.
      }
      
      if (this.preselectedRoomId) {
         // We need to wait for rooms to load? No, the valueChanges subscription will handle fetching rooms.
         // We just set the value, but we might need a small delay or ensure rooms are loaded.
         // Actually, fetching rooms is async. 
         this.availableRooms$ = this.hotelService.getRoomsByHotelId(this.preselectedHotelId!);
         this.bookingForm.patchValue({ roomId: this.preselectedRoomId });
      }
    });
  }

  dateRangeValidator(group: FormGroup) {
    const start = group.get('checkIn')?.value;
    const end = group.get('checkOut')?.value;
    return start && end && start < end ? null : { dateRangeInvalid: true };
  }

  onSubmit() {
    if (this.bookingForm.valid) {
      const dialogRef = this.dialog.open(BookingConfirmDialogComponent, {
        width: '400px',
        data: {
          ...this.bookingForm.value,
          price: 0 // In a real app, calculate based on room price * nights
        }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.processBooking();
        }
      });
    }
  }

  processBooking() {
    const bookingData = {
      ...this.bookingForm.value,
      userId: 1, // Mock user ID
      status: 'confirmed'
    };

    this.bookingService.createBooking(bookingData).subscribe(() => {
      this.snackBar.open('Booking Confirmed!', 'Close', { duration: 3000 });
      this.router.navigate(['/dashboard']);
    });
  }
}
