import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoutingModule } from './user-routing.module';
import { SharedModule } from '../shared/shared.module';
import { UserDashboardContainerComponent } from './containers/user-dashboard.container';

@NgModule({
  declarations: [
    UserDashboardContainerComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    SharedModule
  ],
  exports: [
    UserDashboardContainerComponent
  ]
})
export class UserModule { }