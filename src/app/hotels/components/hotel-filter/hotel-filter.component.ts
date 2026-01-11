import { Component, EventEmitter, Output } from '@angular/core';

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  minRating: number;
  amenities: string[];
}

@Component({
  selector: 'app-hotel-filter',
  templateUrl: './hotel-filter.component.html',
  styleUrl: './hotel-filter.component.scss',
  standalone: false
})
export class HotelFilterComponent {
  @Output() filterChange = new EventEmitter<FilterState>();

  minPrice = 0;
  maxPrice = 50000;
  minRating = 0;
  
  availableAmenities = ['Spa', 'WiFi', 'Pool', 'Gym', 'Parking', 'Restaurant'];
  selectedAmenities: string[] = [];

  onPriceChange() {
    this.emitFilter();
  }

  onRatingChange(rating: number) {
    this.minRating = rating;
    this.emitFilter();
  }

  onAmenityChange(amenity: string, checked: boolean) {
    if (checked) {
      this.selectedAmenities.push(amenity);
    } else {
      this.selectedAmenities = this.selectedAmenities.filter(a => a !== amenity);
    }
    this.emitFilter();
  }

  reset() {
    this.minPrice = 0;
    this.maxPrice = 50000;
    this.minRating = 0;
    this.selectedAmenities = [];
    this.emitFilter();
  }

  private emitFilter() {
    this.filterChange.emit({
      minPrice: this.minPrice,
      maxPrice: this.maxPrice,
      minRating: this.minRating,
      amenities: this.selectedAmenities
    });
  }
}
