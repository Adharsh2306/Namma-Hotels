import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Hotel } from '../../models/hotel.model';
import { HotelService } from '../../core/services/hotel.service';

@Component({
  selector: 'app-hotel-detail-container',
  templateUrl: './hotel-detail.container.html',
  styleUrl: './hotel-detail.container.scss',
  standalone: false
})
export class HotelDetailContainerComponent implements OnInit {
  hotel$!: Observable<Hotel | undefined>;

  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService
  ) {}

  ngOnInit() {
    this.hotel$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        return this.hotelService.getHotelById(id);
      })
    );
  }
}
