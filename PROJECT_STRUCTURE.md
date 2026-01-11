# Project Structure

Hotel Booking and Room Management System (Angular)

```text
D:\L&T\Projects\HotelManagement\
├── angular.json
├── package.json
├── tsconfig.json
├── public/
│   └── assets/
│       └── data/
│           ├── bookings.json
│           ├── hotels.json
│           ├── rooms.json
│           └── users.json
└── src/
    ├── custom-theme.scss
    ├── index.html
    ├── main.ts
    ├── styles.scss
    └── app/
        ├── app-routing.module.ts
        ├── app.component.html
        ├── app.component.scss
        ├── app.component.ts
        ├── app.module.ts
        ├── admin/
        │   ├── admin-routing.module.ts
        │   ├── admin.module.ts
        │   └── containers/
        │       ├── admin-panel.container.html
        │       ├── admin-panel.container.scss
        │       └── admin-panel.container.ts
        ├── auth/
        │   ├── auth-routing.module.ts
        │   ├── auth.module.ts
        │   └── components/
        │       └── login/
        │           ├── login.component.html
        │           ├── login.component.scss
        │           └── login.component.ts
        ├── booking/
        │   ├── booking-routing.module.ts
        │   ├── booking.module.ts
        │   └── components/
        │       └── booking-form/
        │           ├── booking-form.component.html
        │           ├── booking-form.component.scss
        │           └── booking-form.component.ts
        ├── core/
        │   ├── animations/
        │   │   └── route.animations.ts
        │   ├── guards/
        │   │   └── admin.guard.ts
        │   ├── interceptors/
        │   │   └── http.interceptor.ts
        │   └── services/
        │       ├── auth.service.ts
        │       ├── booking.service.ts
        │       ├── hotel.service.ts
        │       ├── loading.service.ts
        │       ├── promotion.service.ts
        │       ├── user.service.ts
        │       └── wishlist.service.ts
        ├── hotels/
        │   ├── hotels-routing.module.ts
        │   ├── hotels.module.ts
        │   ├── components/
        │   │   ├── hotel-filter/
        │   │   │   ├── hotel-filter.component.html
        │   │   │   ├── hotel-filter.component.scss
        │   │   │   └── hotel-filter.component.ts
        │   │   └── room-list/
        │   │       ├── room-list.component.html
        │   │       ├── room-list.component.scss
        │   │       └── room-list.component.ts
        │   └── containers/
        │       ├── hotel-detail.container.html
        │       ├── hotel-detail.container.scss
        │       ├── hotel-detail.container.ts
        │       ├── hotel-list.container.html
        │       ├── hotel-list.container.scss
        │       └── hotel-list.container.ts
        ├── models/
        │   ├── booking.model.ts
        │   ├── hotel.model.ts
        │   ├── room.model.ts
        │   └── user.model.ts
        ├── shared/
        │   ├── shared.module.ts
        │   ├── components/
        │   │   ├── booking-confirm-dialog/
        │   │   │   ├── booking-confirm-dialog.component.html
        │   │   │   ├── booking-confirm-dialog.component.scss
        │   │   │   └── booking-confirm-dialog.component.ts
        │   │   ├── hotel-card/
        │   │   │   ├── hotel-card.component.html
        │   │   │   ├── hotel-card.component.scss
        │   │   │   └── hotel-card.component.ts
        │   │   ├── navbar/
        │   │   │   ├── navbar.component.html
        │   │   │   ├── navbar.component.scss
        │   │   │   └── navbar.component.ts
        │   │   └── skeleton-loader/
        │   │       └── skeleton-loader.component.ts
        │   ├── directives/
        │   │   ├── discounted-room.directive.ts
        │   │   └── fully-booked.directive.ts
        │   └── pipes/
        │       ├── location-filter.pipe.ts
        │       ├── price-filter.pipe.ts
        │       └── rating-filter.pipe.ts
        └── user/
            ├── user-routing.module.ts
            ├── user.module.ts
            ├── components/
            │   ├── login/
            │   │   ├── login.component.html
            │   │   ├── login.component.scss
            │   │   └── login.component.ts
            │   └── user-profile/
            │       ├── user-profile.component.html
            │       ├── user-profile.component.scss
            │       └── user-profile.component.ts
            └── containers/
                ├── user-dashboard.container.html
                ├── user-dashboard.container.scss
                └── user-dashboard.container.ts
```