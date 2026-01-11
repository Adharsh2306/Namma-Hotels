import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HotelsRoutingModule } from './hotels-routing.module';
import { SharedModule } from '../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { HotelListContainerComponent } from './containers/hotel-list.container';
import { HotelDetailContainerComponent } from './containers/hotel-detail.container';
import { RoomListComponent } from './components/room-list/room-list.component';
import { HotelFilterComponent } from './components/hotel-filter/hotel-filter.component';

@NgModule({
  declarations: [
    HotelListContainerComponent,
    HotelDetailContainerComponent,
    RoomListComponent,
    HotelFilterComponent
  ],
  imports: [
    CommonModule,
    HotelsRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    HotelListContainerComponent,
    HotelDetailContainerComponent,
    RoomListComponent
  ]
})
export class HotelsModule { }
