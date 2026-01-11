import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../core/services/booking.service';
import { HotelService } from '../../../core/services/hotel.service';
import { PromotionService, Promotion } from '../../../core/services/promotion.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { BookingConfirmDialogComponent } from '../../../shared/components/booking-confirm-dialog/booking-confirm-dialog.component';
import { Observable, of, combineLatest, switchMap } from 'rxjs';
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
  
  // Price calculation
  basePrice = 0;
  nights = 0;
  totalPrice = 0;
  promoCode = '';
  appliedPromotion: Promotion | null = null;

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
      selection: this.fb.group({
        hotelId: ['', Validators.required],
        roomId: ['', Validators.required],
      }),
      stay: this.fb.group({
        checkIn: ['', Validators.required],
        checkOut: ['', Validators.required],
        guests: [1, [Validators.required, Validators.min(1)]]
      }, { validators: this.dateRangeValidator }),
      guest: this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
      })
    });

    // Room update logic
    this.bookingForm.get('selection.hotelId')?.valueChanges.subscribe(hotelId => {
       if (hotelId) {
         this.availableRooms$ = this.hotelService.getRoomsByHotelId(hotelId);
         this.bookingForm.get('selection')?.patchValue({ roomId: '' });
       }
    });

    this.bookingForm.get('selection.roomId')?.valueChanges.subscribe(roomId => {
        if(roomId) {
            this.hotelService.getAllRooms().subscribe(rooms => {
                const room = rooms.find(r => r.id === roomId);
                if(room) {
                  this.basePrice = room.price;
                  this.calculateTotal();
                }
            });
        }
    });

    // Date update logic
    combineLatest([
      this.bookingForm.get('stay.checkIn')!.valueChanges,
      this.bookingForm.get('stay.checkOut')!.valueChanges
    ]).subscribe(([start, end]) => {
      if (start && end) {
        const diff = new Date(end).getTime() - new Date(start).getTime();
        this.nights = Math.ceil(diff / (1000 * 60 * 60 * 24));
        this.calculateTotal();
      }
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['hotelId']) {
        this.bookingForm.get('selection')?.patchValue({ hotelId: Number(params['hotelId']) });
      }
      if (params['roomId']) {
         setTimeout(() => {
           this.bookingForm.get('selection')?.patchValue({ roomId: Number(params['roomId']) });
         }, 500);
      }
    });
  }

  dateRangeValidator(group: FormGroup) {
    const start = group.get('checkIn')?.value;
    const end = group.get('checkOut')?.value;
    return start && end && new Date(start) < new Date(end) ? null : { dateRangeInvalid: true };
  }

  calculateTotal() {
    const subtotal = this.basePrice * (this.nights > 0 ? this.nights : 1);
    if (this.appliedPromotion) {
      this.totalPrice = subtotal * (1 - this.appliedPromotion.discountPercentage / 100);
    } else {
      this.totalPrice = subtotal;
    }
  }

  applyPromo() {
      if (!this.promoCode) return;
      this.promotionService.validatePromoCode(this.promoCode).subscribe(promo => {
          if (promo) {
              this.appliedPromotion = promo;
              this.calculateTotal();
              this.snackBar.open(`Applied code ${promo.code}: ${promo.discountPercentage}% Off`, 'Close', { duration: 3000 });
          } else {
              this.snackBar.open('Invalid Promo Code', 'Close', { duration: 3000 });
              this.appliedPromotion = null;
              this.calculateTotal();
          }
      });
  }

  onSubmit() {
    if (this.bookingForm.valid) {
      const formValue = {
        ...this.bookingForm.value.selection,
        ...this.bookingForm.value.stay,
        ...this.bookingForm.value.guest
      };

      const dialogRef = this.dialog.open(BookingConfirmDialogComponent, {
        width: '400px',
        data: {
          ...formValue,
          price: this.totalPrice
        }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.processBooking(formValue);
        }
      });
    }
  }

  processBooking(formValue: any) {
    const bookingData = {
      ...formValue,
      userId: 1, 
      status: 'confirmed',
      totalPrice: this.totalPrice
    };

    this.bookingService.createBooking(bookingData).subscribe(() => {
      this.snackBar.open('Booking Confirmed!', 'Close', { duration: 3000 });
      this.router.navigate(['/dashboard']);
    });
  }
}
