import { Component, OnInit } from '@angular/core';
import { HotelService } from '../../core/services/hotel.service';
import { Hotel } from '../../models/hotel.model';
import { Observable, combineLatest, map, startWith, BehaviorSubject } from 'rxjs';
import { FilterState } from '../components/hotel-filter/hotel-filter.component';
import { FormControl } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { staggerList } from '../../core/animations/route.animations';

@Component({
  selector: 'app-hotel-list-container',
  templateUrl: './hotel-list.container.html',
  styleUrl: './hotel-list.container.scss',
  standalone: false,
  animations: [staggerList]
})
export class HotelListContainerComponent implements OnInit {
  hotels$!: Observable<Hotel[]>;
  pagedHotels$!: Observable<Hotel[]>;
  totalHotels = 0;
  
  searchControl = new FormControl('');
  sortControl = new FormControl('rating-desc');
  
  // Pagination
  pageSize = 6;
  pageIndex = 0;
  pageSizeOptions = [6, 12, 24];
  private pageSubject = new BehaviorSubject<{index: number, size: number}>({ index: 0, size: 6 });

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
          
          const matchesFilter = this.applyFilters(hotel);

          return matchesSearch && matchesFilter;
        });

        const sorted = this.applySorting(filtered, sortBy || 'rating-desc');
        this.totalHotels = sorted.length;
        
        // Reset to first page on filter/search change
        if (this.pageIndex !== 0) {
             // We don't reset strictly here to avoid loops, but ideally should.
             // For simplicity, we just keep the index valid or reset if out of bounds.
             const maxPage = Math.ceil(this.totalHotels / this.pageSize) - 1;
             if (this.pageIndex > maxPage) this.pageIndex = 0;
        }
        return sorted;
      })
    );

    this.pagedHotels$ = combineLatest([this.hotels$, this.pageSubject]).pipe(
      map(([hotels, page]) => {
        const startIndex = page.index * page.size;
        return hotels.slice(startIndex, startIndex + page.size);
      })
    );
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.pageSubject.next({ index: event.pageIndex, size: event.pageSize });
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onFilterChange(filter: FilterState) {
    this.filterState = filter;
    this.pageIndex = 0;
    this.pageSubject.next({ index: 0, size: this.pageSize });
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
