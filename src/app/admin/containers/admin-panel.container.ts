import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Booking } from '../../models/booking.model';
import { Room } from '../../models/room.model';
import { Hotel } from '../../models/hotel.model';
import { BookingService } from '../../core/services/booking.service';
import { HotelService } from '../../core/services/hotel.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-admin-panel-container',
  templateUrl: './admin-panel.container.html',
  styleUrl: './admin-panel.container.scss',
  standalone: false
})
export class AdminPanelContainerComponent implements OnInit {
  bookings$: Observable<Booking[]>;
  hotels$: Observable<Hotel[]>;
  rooms$: Observable<Room[]>;
  
  roomForm: FormGroup;
  hotelForm: FormGroup;
  
  editingHotelId: number | null = null;
  editingRoomId: number | null = null;
  
  hotelMap: { [id: number]: string } = {};

  dashboardStats$: Observable<any>;

  constructor(
    private bookingService: BookingService,
    private hotelService: HotelService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.bookings$ = this.bookingService.getBookings();
    this.hotels$ = this.hotelService.getHotels();
    this.rooms$ = this.hotelService.getAllRooms();

    // Calculate Stats
    this.dashboardStats$ = combineLatest([
      this.bookings$,
      this.hotels$,
      this.rooms$
    ]).pipe(
      map(([bookings, hotels, rooms]: [Booking[], Hotel[], Room[]]) => {
        const totalRevenue = bookings
          .filter(b => b.status === 'confirmed')
          .reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);
        
        const activeBookings = bookings.filter(b => b.status === 'confirmed').length;
        const pendingBookings = bookings.filter(b => b.status === 'pending').length;

        return {
          totalHotels: hotels.length,
          totalRooms: rooms.length,
          totalBookings: bookings.length,
          activeBookings,
          pendingBookings,
          revenue: totalRevenue
        };
      })
    );

    this.roomForm = this.fb.group({
      hotelId: ['', Validators.required],
      type: ['standard', Validators.required],
      price: [1000, [Validators.required, Validators.min(0)]],
      isAvailable: [true],
      isDiscounted: [false]
    });

    this.hotelForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required],
      priceRange: ['Mid-Range', Validators.required],
      rating: [4, [Validators.required, Validators.min(1), Validators.max(5)]],
      description: ['', Validators.required],
      imageUrl: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', Validators.required]
    });
  }

  ngOnInit() {
    this.hotels$.subscribe(hotels => {
      this.hotelMap = {};
      hotels.forEach(h => this.hotelMap[h.id] = h.name);
    });
  }
  
  getHotelName(id: number): string {
    return this.hotelMap[id] || 'Unknown Hotel';
  }

  // Hotel Management
  saveHotel() {
    if (this.hotelForm.valid) {
      if (this.editingHotelId) {
        // Update
        const updatedHotel: Hotel = {
          id: this.editingHotelId,
          reviews: 0, // In real app, preserve existing
          amenities: [], // In real app, preserve existing
          policies: [], // In real app, preserve existing
          ...this.hotelForm.value
        };
        this.hotelService.updateHotel(updatedHotel).subscribe(() => {
          this.snackBar.open('Hotel Updated Successfully', 'Close', { duration: 3000 });
          this.resetHotelForm();
        });
      } else {
        // Add
        const newHotel: Hotel = {
          id: Math.floor(Math.random() * 100000),
          reviews: 0,
          amenities: [],
          policies: [],
          ...this.hotelForm.value
        };
        this.hotelService.addHotel(newHotel).subscribe(() => {
          this.snackBar.open('Hotel Added Successfully', 'Close', { duration: 3000 });
          this.resetHotelForm();
        });
      }
    }
  }

  editHotel(hotel: Hotel) {
    this.editingHotelId = hotel.id;
    this.hotelForm.patchValue({
      name: hotel.name,
      location: hotel.location,
      priceRange: hotel.priceRange,
      rating: hotel.rating,
      description: hotel.description,
      imageUrl: hotel.imageUrl
    });
  }

  deleteHotel(id: number) {
    if(confirm('Are you sure you want to delete this hotel?')) {
      this.hotelService.deleteHotel(id).subscribe(() => {
        this.snackBar.open('Hotel Deleted', 'Close', { duration: 3000 });
        if (this.editingHotelId === id) this.resetHotelForm();
      });
    }
  }

  resetHotelForm() {
    this.editingHotelId = null;
    this.hotelForm.reset({ 
      priceRange: 'Mid-Range', 
      rating: 4,
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
    });
  }

  // Room Management
  saveRoom() {
    if (this.roomForm.valid) {
      if (this.editingRoomId) {
        // Update
        const updatedRoom: Room = {
          id: this.editingRoomId,
          capacity: 2, // Preserve
          size: 300, // Preserve
          features: [], // Preserve
          ...this.roomForm.value
        };
        this.hotelService.updateRoom(updatedRoom).subscribe(() => {
          this.snackBar.open('Room Updated Successfully', 'Close', { duration: 3000 });
          this.resetRoomForm();
        });
      } else {
        // Add
        const newRoom: Room = {
          id: Math.floor(Math.random() * 100000),
          capacity: 2,
          size: 300,
          features: [],
          ...this.roomForm.value
        };
        this.hotelService.addRoom(newRoom).subscribe(() => {
          this.snackBar.open('Room Added Successfully', 'Close', { duration: 3000 });
          this.resetRoomForm();
        });
      }
    }
  }

  editRoom(room: Room) {
    this.editingRoomId = room.id;
    this.roomForm.patchValue({
      hotelId: room.hotelId,
      type: room.type,
      price: room.price,
      isAvailable: room.isAvailable,
      isDiscounted: room.isDiscounted
    });
  }

  deleteRoom(id: number) {
    if(confirm('Are you sure you want to delete this room?')) {
      this.hotelService.deleteRoom(id).subscribe(() => {
        this.snackBar.open('Room Deleted', 'Close', { duration: 3000 });
        if (this.editingRoomId === id) this.resetRoomForm();
      });
    }
  }

  resetRoomForm() {
    this.editingRoomId = null;
    this.roomForm.reset({ 
      hotelId: '', 
      type: 'standard', 
      price: 1000, 
      isAvailable: true, 
      isDiscounted: false 
    });
  }
}
