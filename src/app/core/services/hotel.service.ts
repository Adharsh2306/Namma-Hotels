import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of, tap, map, delay } from 'rxjs';
import { Hotel, Review } from '../../models/hotel.model';
import { Room } from '../../models/room.model';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  private dataPath = 'assets/data';
  
  private hotelsSubject = new BehaviorSubject<Hotel[]>([]);
  hotels$ = this.hotelsSubject.asObservable();

  private roomsSubject = new BehaviorSubject<Room[]>([]);
  rooms$ = this.roomsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadInitialData();
  }

  private loadInitialData() {
    this.http.get<Hotel[]>(`${this.dataPath}/hotels.json`).subscribe(hotels => {
      this.hotelsSubject.next(hotels);
    });

    this.http.get<Room[]>(`${this.dataPath}/rooms.json`).subscribe(rooms => {
      this.roomsSubject.next(rooms);
    });
  }

  getHotels(): Observable<Hotel[]> {
    return this.hotels$.pipe(delay(1500));
  }

  getHotelById(id: number): Observable<Hotel | undefined> {
    return this.hotels$.pipe(
      delay(1500),
      map(hotels => hotels.find(h => h.id === id))
    );
  }

  addHotel(hotel: Hotel): Observable<Hotel> {
    const currentHotels = this.hotelsSubject.value;
    const newHotels = [...currentHotels, hotel];
    this.hotelsSubject.next(newHotels);
    return of(hotel);
  }

  updateHotel(updatedHotel: Hotel): Observable<Hotel> {
    const currentHotels = this.hotelsSubject.value;
    const index = currentHotels.findIndex(h => h.id === updatedHotel.id);
    if (index !== -1) {
      const newHotels = [...currentHotels];
      newHotels[index] = updatedHotel;
      this.hotelsSubject.next(newHotels);
    }
    return of(updatedHotel);
  }

  deleteHotel(id: number): Observable<boolean> {
    const currentHotels = this.hotelsSubject.value;
    const newHotels = currentHotels.filter(h => h.id !== id);
    this.hotelsSubject.next(newHotels);
    return of(true);
  }

  getRoomsByHotelId(hotelId: number): Observable<Room[]> {
    return this.rooms$.pipe(
      map(rooms => rooms.filter(r => r.hotelId === hotelId))
    );
  }

  getAllRooms(): Observable<Room[]> {
    return this.rooms$;
  }

  addRoom(room: Room): Observable<Room> {
    const currentRooms = this.roomsSubject.value;
    const newRooms = [...currentRooms, room];
    this.roomsSubject.next(newRooms);
    return of(room);
  }

  updateRoom(updatedRoom: Room): Observable<Room> {
    const currentRooms = this.roomsSubject.value;
    const index = currentRooms.findIndex(r => r.id === updatedRoom.id);
    if (index !== -1) {
      const newRooms = [...currentRooms];
      newRooms[index] = updatedRoom;
      this.roomsSubject.next(newRooms);
    }
    return of(updatedRoom);
  }

  deleteRoom(id: number): Observable<boolean> {
    const currentRooms = this.roomsSubject.value;
    const newRooms = currentRooms.filter(r => r.id !== id);
    this.roomsSubject.next(newRooms);
    return of(true);
  }

  addReview(hotelId: number, review: Review): Observable<boolean> {
    const currentHotels = this.hotelsSubject.value;
    const index = currentHotels.findIndex(h => h.id === hotelId);
    if (index !== -1) {
      const hotel = { ...currentHotels[index] };
      const reviews = hotel.reviewsList ? [...hotel.reviewsList, review] : [review];
      
      // Recalculate rating
      const totalRating = reviews.reduce((acc, curr) => acc + curr.rating, 0);
      hotel.rating = parseFloat((totalRating / reviews.length).toFixed(1));
      hotel.reviews = reviews.length;
      hotel.reviewsList = reviews;

      const newHotels = [...currentHotels];
      newHotels[index] = hotel;
      this.hotelsSubject.next(newHotels);
      return of(true);
    }
    return of(false);
  }
}