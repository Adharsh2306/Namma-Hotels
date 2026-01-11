import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HotelListContainerComponent } from './containers/hotel-list.container';
import { HotelDetailContainerComponent } from './containers/hotel-detail.container';
import { RoomListComponent } from './components/room-list/room-list.component';

const routes: Routes = [
  { path: '', component: HotelListContainerComponent },
  { 
    path: 'hotel/:id', 
    component: HotelDetailContainerComponent,
    children: [
        { path: 'rooms', redirectTo: 'rooms/standard', pathMatch: 'full' },
        { path: 'rooms', children: [
            { path: 'standard', component: RoomListComponent, data: { type: 'standard' } },
            { path: 'deluxe', component: RoomListComponent, data: { type: 'deluxe' } },
            { path: 'suite', component: RoomListComponent, data: { type: 'suite' } }
        ]}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HotelsRoutingModule { }