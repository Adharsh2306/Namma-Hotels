import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, switchMap, map, shareReplay } from 'rxjs';
import { Hotel } from '../../models/hotel.model';
import { Room } from '../../models/room.model';
import { HotelService } from '../../core/services/hotel.service';

@Component({
  selector: 'app-hotel-detail-container',
  templateUrl: './hotel-detail.container.html',
  styleUrl: './hotel-detail.container.scss',
  standalone: false
})
export class HotelDetailContainerComponent implements OnInit {
  hotel$!: Observable<Hotel | undefined>;
  priceRange$!: Observable<string>;

  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService
  ) {}

  ngOnInit() {
    const hotelId$ = this.route.paramMap.pipe(
      map(params => Number(params.get('id')))
    );

    this.hotel$ = hotelId$.pipe(
      switchMap(id => this.hotelService.getHotelById(id)),
      shareReplay(1)
    );

    this.priceRange$ = hotelId$.pipe(
      switchMap(id => this.hotelService.getRoomsByHotelId(id)),
      map(rooms => {
        if (!rooms || rooms.length === 0) return 'N/A';
        const prices = rooms.map(r => r.price);
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        
        if (min === max) return `$${min}`;
        return `$${min} - $${max}`;
      })
    );
  }
}