import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../core/services/booking.service';
import { HotelService } from '../../../core/services/hotel.service';
import { PromotionService, Promotion } from '../../../core/services/promotion.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { BookingConfirmDialogComponent } from '../../../shared/components/booking-confirm-dialog/booking-confirm-dialog.component';
import { Observable, of } from 'rxjs';
import { Hotel } from '../../../models/hotel.model';
import { Room } from '../../../models/room.model';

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

  // Promo Code
  promoCode = '';
  appliedPromotion: Promotion | null = null;
  selectedRoomPrice = 0;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private hotelService: HotelService,
    private promotionService: PromotionService,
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

    this.bookingForm.get('hotelId')?.valueChanges.subscribe(hotelId => {
       if (hotelId) {
         this.availableRooms$ = this.hotelService.getRoomsByHotelId(hotelId);
         if (this.bookingForm.get('roomId')?.value && this.preselectedHotelId !== hotelId) {
             this.bookingForm.patchValue({ roomId: '' });
         }
       } else {
         this.availableRooms$ = of([]);
       }
    });

    // Track room price
    this.bookingForm.get('roomId')?.valueChanges.subscribe(roomId => {
        if(roomId) {
            this.hotelService.getAllRooms().subscribe(rooms => {
                const room = rooms.find(r => r.id === roomId);
                if(room) this.selectedRoomPrice = room.price;
            });
        }
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.preselectedHotelId = Number(params['hotelId']) || null;
      this.preselectedRoomId = Number(params['roomId']) || null;

      if (this.preselectedHotelId) {
        this.bookingForm.patchValue({ hotelId: this.preselectedHotelId });
      }
      
      if (this.preselectedRoomId) {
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

  applyPromo() {
      if (!this.promoCode) return;
      this.promotionService.validatePromoCode(this.promoCode).subscribe(promo => {
          if (promo) {
              this.appliedPromotion = promo;
              this.snackBar.open(`Applied code ${promo.code}: ${promo.discountPercentage}% Off`, 'Close', { duration: 3000 });
          } else {
              this.snackBar.open('Invalid Promo Code', 'Close', { duration: 3000 });
              this.appliedPromotion = null;
          }
      });
  }

  get totalPrice(): number {
      if (!this.selectedRoomPrice) return 0;
      // Simple logic: 1 night calculation for demo, typically date diff * price
      const basePrice = this.selectedRoomPrice;
      if (this.appliedPromotion) {
          return basePrice - (basePrice * (this.appliedPromotion.discountPercentage / 100));
      }
      return basePrice;
  }

  onSubmit() {
    if (this.bookingForm.valid) {
      const dialogRef = this.dialog.open(BookingConfirmDialogComponent, {
        width: '400px',
        data: {
          ...this.bookingForm.value,
          price: this.totalPrice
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
      status: 'confirmed',
      totalPrice: this.totalPrice
    };

    this.bookingService.createBooking(bookingData).subscribe(() => {
      this.snackBar.open('Booking Confirmed!', 'Close', { duration: 3000 });
      this.router.navigate(['/dashboard']);
    });
  }
}