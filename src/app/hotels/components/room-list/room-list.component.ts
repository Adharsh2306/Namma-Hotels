import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, combineLatest, map, switchMap, of } from 'rxjs';
import { Room } from '../../../models/room.model';
import { HotelService } from '../../../core/services/hotel.service';

@Component({
  selector: 'app-room-list',
  templateUrl: './room-list.component.html',
  styleUrl: './room-list.component.scss',
  standalone: false
})
export class RoomListComponent implements OnInit {
  rooms$!: Observable<Room[]>;

  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService
  ) {}

  ngOnInit() {
    this.rooms$ = combineLatest([
      this.route.data,
      // We need to look up the route tree for the 'id' parameter
      // Structure: hotel/:id -> rooms -> standard
      this.route.parent?.parent?.paramMap ?? of(null)
    ]).pipe(
      switchMap(([data, params]) => {
        const type = data['type'];
        // Fallback to check parent if grandparent is null (though in our structure it should be grandparent)
        const hotelId = params?.get('id') ? Number(params.get('id')) : null;

        if (!hotelId) {
          console.warn('Hotel ID not found in route parameters');
          return of([]);
        }
        
        return this.hotelService.getRoomsByHotelId(hotelId).pipe(
          map(rooms => rooms.filter(room => room.type === type))
        );
      })
    );
  }
}