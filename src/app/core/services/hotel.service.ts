import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Hotel } from '../../models/hotel.model';
import { Room } from '../../models/room.model';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  private dataPath = 'assets/data';

  constructor(private http: HttpClient) {}

  getHotels(): Observable<Hotel[]> {
    return this.http.get<Hotel[]>(`${this.dataPath}/hotels.json`);
  }

  getHotelById(id: number): Observable<Hotel | undefined> {
    return this.getHotels().pipe(
      map(hotels => hotels.find(h => h.id === id))
    );
  }

  getRoomsByHotelId(hotelId: number): Observable<Room[]> {
    return this.http.get<Room[]>(`${this.dataPath}/rooms.json`).pipe(
      map(rooms => rooms.filter(r => r.hotelId === hotelId))
    );
  }

  deleteRoom(id: number): Observable<boolean> {
    console.log('Mock delete room:', id);
    return of(true);
  }
}
