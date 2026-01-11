import { Pipe, PipeTransform } from '@angular/core';
import { Hotel } from '../../models/hotel.model';

@Pipe({
  name: 'priceFilter',
  standalone: false
})
export class PriceFilterPipe implements PipeTransform {
  transform(hotels: Hotel[], priceRange?: string): Hotel[] {
    if (!hotels || !priceRange) return hotels;
    return hotels.filter(h => h.priceRange === priceRange);
  }
}
