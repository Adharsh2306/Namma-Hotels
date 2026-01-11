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
      this.route.parent!.paramMap,
      this.route.data
    ]).pipe(
      switchMap(([params, data]) => {
        const hotelId = Number(params.get('id'));
        const type = data['type'];
        if (!hotelId) return of([]);
        
        return this.hotelService.getRoomsByHotelId(hotelId).pipe(
          map(rooms => rooms.filter(room => room.type === type))
        );
      })
    );
  }
}
