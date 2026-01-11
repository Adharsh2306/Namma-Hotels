import { Component, Input, OnInit } from '@angular/core';
import { Hotel } from '../../../models/hotel.model';
import { WishlistService } from '../../../core/services/wishlist.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-hotel-card',
  templateUrl: './hotel-card.component.html',
  styleUrl: './hotel-card.component.scss',
  standalone: false
})
export class HotelCardComponent implements OnInit {
  @Input() hotel!: Hotel;
  isFavorite$!: Observable<boolean>;

  constructor(private wishlistService: WishlistService) {}

  ngOnInit() {
    this.isFavorite$ = this.wishlistService.favorites$.pipe(
      map(favorites => favorites.includes(this.hotel.id))
    );
  }

  toggleFavorite(event: Event) {
    event.stopPropagation();
    event.preventDefault();
    this.wishlistService.toggleFavorite(this.hotel.id);
  }
}