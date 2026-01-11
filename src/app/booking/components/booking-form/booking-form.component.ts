import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../core/services/booking.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { BookingConfirmDialogComponent } from '../../../shared/components/booking-confirm-dialog/booking-confirm-dialog.component';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss',
  standalone: false
})
export class BookingFormComponent implements OnInit {
  bookingForm: FormGroup;
  hotelId: number | null = null;
  roomId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.bookingForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      checkIn: ['', Validators.required],
      checkOut: ['', Validators.required],
      guests: [1, [Validators.required, Validators.min(1)]]
    }, { validators: this.dateRangeValidator });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.hotelId = Number(params['hotelId']);
      this.roomId = Number(params['roomId']);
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
          price: 200 // Mock price, ideally fetched from room service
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
      hotelId: this.hotelId,
      roomId: this.roomId,
      userId: 1, // Mock user ID
      status: 'confirmed'
    };

    this.bookingService.createBooking(bookingData).subscribe(() => {
      this.snackBar.open('Booking Confirmed!', 'Close', { duration: 3000 });
      this.router.navigate(['/dashboard']);
    });
  }
}