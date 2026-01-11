import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoutingModule } from './user-routing.module';
import { SharedModule } from '../shared/shared.module';
import { UserDashboardContainerComponent } from './containers/user-dashboard.container';
import { LoginComponent } from './components/login/login.component';

@NgModule({
  declarations: [
    UserDashboardContainerComponent,
    LoginComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    SharedModule
  ],
  exports: [
    UserDashboardContainerComponent,
    LoginComponent
  ]
})
export class UserModule { }