import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import { httpInterceptor } from './core/interceptors/http.interceptor';

import { HotelsModule } from './hotels/hotels.module';
import { BookingModule } from './booking/booking.module';
import { UserModule } from './user/user.module';
import { AdminModule } from './admin/admin.module';
import { AuthModule } from './auth/auth.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    SharedModule,
    HotelsModule,
    BookingModule,
    UserModule,
    AdminModule,
    AuthModule
  ],
  providers: [
    provideHttpClient(withInterceptors([httpInterceptor]))
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }