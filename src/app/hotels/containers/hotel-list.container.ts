import { Component, OnInit } from '@angular/core';
import { HotelService } from '../../core/services/hotel.service';
import { Hotel } from '../../models/hotel.model';
import { Observable, combineLatest, map, startWith } from 'rxjs';
import { FilterState } from '../components/hotel-filter/hotel-filter.component';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-hotel-list-container',
  templateUrl: './hotel-list.container.html',
  styleUrl: './hotel-list.container.scss',
  standalone: false
})
export class HotelListContainerComponent implements OnInit {
  hotels$!: Observable<Hotel[]>;
  searchControl = new FormControl('');
  sortControl = new FormControl('rating-desc');
  
  private filterState: FilterState = {
    minPrice: 0,
    maxPrice: 50000,
    minRating: 0,
    amenities: []
  };

  constructor(private hotelService: HotelService) {}

  ngOnInit() {
    const hotelsSource$ = this.hotelService.getHotels();
    const search$ = this.searchControl.valueChanges.pipe(startWith(''));
    const sort$ = this.sortControl.valueChanges.pipe(startWith('rating-desc'));

    this.hotels$ = combineLatest([hotelsSource$, search$, sort$]).pipe(
      map(([hotels, searchTerm, sortBy]) => {
        let filtered = hotels.filter(hotel => {
          const matchesSearch = !searchTerm || 
            hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            hotel.location.toLowerCase().includes(searchTerm.toLowerCase());
          
          const matchesPrice = hotel.reviewsList?.[0]?.rating >= 0; // Just placeholder for real price logic if priceRange was numeric
          // For now, filtering based on current filterState which is updated via onFilterChange
          const matchesFilter = this.applyFilters(hotel);

          return matchesSearch && matchesFilter;
        });

        // Sorting
        return this.applySorting(filtered, sortBy || 'rating-desc');
      })
    );
  }

  onFilterChange(filter: FilterState) {
    this.filterState = filter;
    // Trigger refresh
    this.searchControl.setValue(this.searchControl.value);
  }

  private applyFilters(hotel: Hotel): boolean {
    const matchesRating = hotel.rating >= this.filterState.minRating;
    const matchesAmenities = this.filterState.amenities.every(amenity => 
      hotel.amenities.some(a => a.name === amenity)
    );
    // Note: priceRange in current JSON is "Luxury" or "Mid-Range". 
    // For a real slider to work, we'd need numeric prices on Hotel model.
    return matchesRating && matchesAmenities;
  }

  private applySorting(hotels: Hotel[], sortBy: string): Hotel[] {
    const sorted = [...hotels];
    switch (sortBy) {
      case 'rating-desc':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'price-asc':
        // Mapping "Luxury" to 5000 and "Mid-Range" to 2000 for demo sorting
        return sorted.sort((a, b) => this.getPriceValue(a.priceRange) - this.getPriceValue(b.priceRange));
      case 'price-desc':
        return sorted.sort((a, b) => this.getPriceValue(b.priceRange) - this.getPriceValue(a.priceRange));
      default:
        return sorted;
    }
  }

  private getPriceValue(range: string): number {
    return range === 'Luxury' ? 5000 : 2000;
  }
}
