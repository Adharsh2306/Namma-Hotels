import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserDashboardContainerComponent } from './containers/user-dashboard.container';
import { LoginComponent } from './components/login/login.component';

const routes: Routes = [
  { path: '', component: UserDashboardContainerComponent },
  { path: 'login', component: LoginComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }