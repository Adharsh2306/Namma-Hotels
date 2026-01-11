import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSliderModule } from '@angular/material/slider';
import { MatStepperModule } from '@angular/material/stepper';
import { MatPaginatorModule } from '@angular/material/paginator';

import { NavbarComponent } from './components/navbar/navbar.component';
import { PriceFilterPipe } from './pipes/price-filter.pipe';
import { RatingFilterPipe } from './pipes/rating-filter.pipe';
import { LocationFilterPipe } from './pipes/location-filter.pipe';
import { FullyBookedDirective } from './directives/fully-booked.directive';
import { DiscountedRoomDirective } from './directives/discounted-room.directive';
import { BookingConfirmDialogComponent } from './components/booking-confirm-dialog/booking-confirm-dialog.component';
import { HotelCardComponent } from './components/hotel-card/hotel-card.component';
import { SkeletonLoaderComponent } from './components/skeleton-loader/skeleton-loader.component';

const MATERIAL_MODULES = [
  MatButtonModule,
  MatCardModule,
  MatCheckboxModule,
  MatDialogModule,
  MatDividerModule,
  MatFormFieldModule,
  MatIconModule,
  MatInputModule,
  MatListModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatSnackBarModule,
  MatTableModule,
  MatToolbarModule,
  MatDatepickerModule,
  MatNativeDateModule,
  MatTabsModule,
  MatSlideToggleModule,
  MatTooltipModule,
  MatSliderModule,
  MatStepperModule,
  MatPaginatorModule
];

@NgModule({
  declarations: [
    NavbarComponent,
    PriceFilterPipe,
    RatingFilterPipe,
    LocationFilterPipe,
    FullyBookedDirective,
    DiscountedRoomDirective,
    BookingConfirmDialogComponent,
    HotelCardComponent,
    SkeletonLoaderComponent
  ],
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, ...MATERIAL_MODULES],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    NavbarComponent,
    PriceFilterPipe,
    RatingFilterPipe,
    LocationFilterPipe,
    FullyBookedDirective,
    DiscountedRoomDirective,
    HotelCardComponent,
    SkeletonLoaderComponent,
    ...MATERIAL_MODULES,
  ],
})
export class SharedModule {}