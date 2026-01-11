import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HotelsRoutingModule } from './hotels-routing.module';
import { SharedModule } from '../shared/shared.module';

import { HotelListContainerComponent } from './containers/hotel-list.container';
import { HotelDetailContainerComponent } from './containers/hotel-detail.container';
import { HotelCardComponent } from './components/hotel-card/hotel-card.component';
import { RoomListComponent } from './components/room-list/room-list.component';

@NgModule({
  declarations: [
    HotelListContainerComponent,
    HotelDetailContainerComponent,
    HotelCardComponent,
    RoomListComponent
  ],
  imports: [
    CommonModule,
    HotelsRoutingModule,
    SharedModule
  ],
  exports: [
    HotelListContainerComponent,
    HotelDetailContainerComponent,
    RoomListComponent
  ]
})
export class HotelsModule { }