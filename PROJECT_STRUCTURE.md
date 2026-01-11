# Project Structure

Hotel Booking and Room Management System (Angular)

```

src/
└── app/
├── core/
│   ├── guards/
│   │   └── admin.guard.ts
│   ├── interceptors/
│   │   └── http.interceptor.ts
│   └── services/
│       └── auth.service.ts
│
├── shared/
│   ├── components/
│   │   └── navbar/
│   │       ├── navbar.component.ts
│   │       ├── navbar.component.html
│   │       └── navbar.component.scss
│   ├── pipes/
│   │   ├── price-filter.pipe.ts
│   │   ├── rating-filter.pipe.ts
│   │   └── location-filter.pipe.ts
│   ├── directives/
│   │   ├── fully-booked.directive.ts
│   │   └── discounted-room.directive.ts
│   └── shared.module.ts
│
├── models/
│   ├── hotel.model.ts
│   ├── room.model.ts
│   ├── booking.model.ts
│   └── user.model.ts
│
├── hotels/
│   ├── components/
│   │   ├── hotel-card/
│   │   │   ├── hotel-card.component.ts
│   │   │   └── hotel-card.component.html
│   │   └── room-list/
│   │       ├── room-list.component.ts
│   │       └── room-list.component.html
│   ├── containers/
│   │   ├── hotel-list.container.ts
│   │   └── hotel-detail.container.ts
│   ├── services/
│   │   └── hotel.service.ts
│   ├── hotels-routing.module.ts
│   └── hotels.module.ts
│
├── booking/
│   ├── components/
│   │   └── booking-form/
│   │       ├── booking-form.component.ts
│   │       └── booking-form.component.html
│   ├── services/
│   │   └── booking.service.ts
│   ├── booking-routing.module.ts
│   └── booking.module.ts
│
├── user/
│   ├── containers/
│   │   └── user-dashboard.container.ts
│   ├── components/
│   │   └── login/
│   │       ├── login.component.ts
│   │       ├── login.component.html
│   │       └── login.component.scss
│   ├── services/
│   │   └── user.service.ts
│   ├── user-routing.module.ts
│   └── user.module.ts
│
├── admin/
│   ├── containers/
│   │   └── admin-panel.container.ts
│   ├── services/
│   │   └── admin.service.ts
│   ├── admin-routing.module.ts
│   └── admin.module.ts
│
├── app-routing.module.ts
├── app.component.ts
└── app.module.ts

```
