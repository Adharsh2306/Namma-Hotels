import { Component, OnInit } from '@angular/core';
import { Observable, combineLatest, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Hotel } from '../../models/hotel.model';
import { HotelService } from '../../core/services/hotel.service';
import { FilterState } from '../components/hotel-filter/hotel-filter.component';

@Component({
  selector: 'app-hotel-list-container',
  templateUrl: './hotel-list.container.html',
  styleUrl: './hotel-list.container.scss',
  standalone: false
})
export class HotelListContainerComponent implements OnInit {
  hotels$!: Observable<Hotel[]>;
  private filterSubject = new BehaviorSubject<FilterState>({
    minPrice: 0,
    maxPrice: 50000,
    minRating: 0,
    amenities: []
  });

  constructor(private hotelService: HotelService) {}

  ngOnInit() {
    this.hotels$ = combineLatest([
      this.hotelService.getHotels(),
      this.filterSubject.asObservable()
    ]).pipe(
      map(([hotels, filter]) => {
        return hotels.filter(hotel => {
          // Price Logic (Mocking price from priceRange string for demo)
          let price = 0;
          if (hotel.priceRange === 'Luxury') price = 20000;
          else if (hotel.priceRange === 'Mid-Range') price = 8000;
          else price = 3000;

          const matchesPrice = price >= filter.minPrice && price <= filter.maxPrice;
          const matchesRating = hotel.rating >= filter.minRating;
          
          const matchesAmenities = filter.amenities.length === 0 || 
            filter.amenities.every(reqAmenity => 
              hotel.amenities.some(hAmenity => hAmenity.name.includes(reqAmenity))
            );

          return matchesPrice && matchesRating && matchesAmenities;
        });
      })
    );
  }

  onFilterChange(filter: FilterState) {
    this.filterSubject.next(filter);
  }
}
