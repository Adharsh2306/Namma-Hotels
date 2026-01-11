import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Hotel } from '../../models/hotel.model';
import { HotelService } from '../../core/services/hotel.service';

@Component({
  selector: 'app-hotel-list-container',
  templateUrl: './hotel-list.container.html',
  styleUrl: './hotel-list.container.scss',
  standalone: false
})
export class HotelListContainerComponent implements OnInit {
  hotels$!: Observable<Hotel[]>;
  searchTerm: string = '';
  selectedPrice: string = '';
  minRating: number = 0;

  constructor(private hotelService: HotelService) {}

  ngOnInit() {
    this.hotels$ = this.hotelService.getHotels();
  }

  scrollToHotels() {
    const element = document.getElementById('hotels-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}