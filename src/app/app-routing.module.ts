import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { HotelListContainerComponent } from "./hotels/containers/hotel-list.container";
import { HotelDetailContainerComponent } from "./hotels/containers/hotel-detail.container";
import { BookingFormComponent } from "./booking/components/booking-form/booking-form.component";
import { UserDashboardContainerComponent } from "./user/containers/user-dashboard.container";
import { AdminPanelContainerComponent } from "./admin/containers/admin-panel.container";
import { RoomListComponent } from "./hotels/components/room-list/room-list.component";
import { LoginComponent } from "./auth/components/login/login.component";

import { AdminGuard } from "./core/guards/admin.guard";

const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "hotels",
  },
  {
    path: "login",
    component: LoginComponent,
  },
  {
    path: "hotels",
    component: HotelListContainerComponent,
  },
  {
    path: "hotel/:id",
    component: HotelDetailContainerComponent,
    children: [
      { path: '', redirectTo: 'rooms/standard', pathMatch: 'full' },
      {
        path: "rooms",
        children: [
          { path: "standard", component: RoomListComponent, data: { type: 'standard' } },
          { path: "deluxe", component: RoomListComponent, data: { type: 'deluxe' } },
          { path: "suite", component: RoomListComponent, data: { type: 'suite' } },
        ],
      },
    ],
  },
  {
    path: "book",
    component: BookingFormComponent,
  },
  {
    path: "dashboard",
    component: UserDashboardContainerComponent,
  },
  {
    path: "admin",
    component: AdminPanelContainerComponent,
    canActivate: [AdminGuard],
  },
  {
    path: "**",
    redirectTo: "hotels",
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
