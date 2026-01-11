<h1 align="center">Hotel Booking & Management System</h1>
<p align="center"><strong>Modern Hotel Reservation & Administration Platform</strong></p>

<p align="center">
   <a href="https://angular.io/"><img src="https://img.shields.io/badge/Angular-17+-red.svg?style=flat-square&logo=angular" alt="Angular" /></a>
   <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Latest-blue.svg?style=flat-square&logo=typescript" alt="TypeScript" /></a>
   <a href="https://material.angular.io/"><img src="https://img.shields.io/badge/Material%20Design-v17-purple.svg?style=flat-square&logo=material-design" alt="Material Design" /></a>
   <a href="https://responsive.is/"><img src="https://img.shields.io/badge/Responsive-Mobile%20First-brightgreen.svg?style=flat-square" alt="Responsive" /></a>
</p>

The **Hotel Booking & Management System** is a comprehensive Single Page Application (SPA) built with **Angular 17+**. It provides a seamless experience for users to search for hotels, view detailed amenities, and book rooms via a multi-step wizard. It also features a powerful **Admin Dashboard** for managing properties, rooms, and viewing business analytics.

## Color Reference

| Purpose    | Hex     | Usage                           |
| ---------- | ------- | ------------------------------- |
| Primary    | #1976D2 | Headers, Buttons, Active States |
| Secondary  | #42A5F5 | Hovers, Light Backgrounds       |
| Accent     | #FF4081 | Favorites, Call to Actions      |
| Success    | #4CAF50 | Confirmed Status, Available     |
| Warn       | #F44336 | Alerts, Cancelled Status        |
| Background | #F5F7FA | App Background                  |

## 🚀 Key Features

### User Experience

- **Smart Search & Filter**: Find hotels by location, price range, and rating.
- **Rich Hotel Details**: View high-quality images, amenities, guest reviews, and nearby attractions.
- **Seamless Booking**: A multi-step **MatStepper** booking wizard with form validation.
- **User Dashboard**: Manage booking history, view status (Confirmed/Pending/Cancelled), and manage a wishlist of favorite properties.
- **Profile Management**: Update personal details and stay preferences.

### Administration

- **Admin Dashboard**: Visual analytics for Total Revenue, Bookings, and Property counts.
- **Property Management**: Add, edit, or delete hotels and rooms using intuitive forms.
- **Reservation Oversight**: View all system bookings and their current status.

### Technical

- **Animations**: Smooth route transitions (`fadeAnimation`) and list staggering (`staggerList`).
- **Responsive Design**: Mobile-first layout using CSS Grid and Flexbox.
- **Mock Backend**: Full data simulation using JSON files and RxJS services.

## 🛠️ Tech Stack

- **Framework**: Angular 17+
- **Styling**: Angular Material, SCSS, Custom Theme
- **State Management**: RxJS (BehaviorSubjects, Observables)
- **Forms**: Reactive Forms with custom validators
- **Routing**: Lazy Loading, Guards (`AdminGuard`), Resolvers

## 📂 Project Architecture

The project follows a **Scalable Modular Architecture**:

- `CoreModule`: Singleton services (`AuthService`, `HotelService`), Interceptors (`HttpInterceptor`), and Guards.
- `SharedModule`: Reusable components (`HotelCard`, `Navbar`), Pipes (`PriceFilter`), and Directives.
- `FeatureModules`:
  - `HotelsModule`: Browsing and details logic.
  - `BookingModule`: Reservation wizard.
  - `UserModule`: User dashboard and profile.
  - `AdminModule`: Administration panel and statistics.
  - `AuthModule`: Authentication components.

## ⚙️ Setup & Installation

### Prerequisites

- Node.js (v18+)
- Angular CLI v17+

### Getting Started

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd hotel-management
   ```

2. **Install Dependencies**:

   ```bash
   npm install
   ```

3. **Run the Application**:
   ```bash
   ng serve
   ```
   Navigate to `http://localhost:4200/`.

## 🎓 Academic Alignment (Angular Concepts)

This project demonstrates advanced Angular patterns suitable for academic evaluation:

- **Routing & Guards**: Protecting admin routes using `CanActivateFn`.
- **Interceptors**: Global error handling and loading indicators.
- **Component Communication**: Input/Output bindings and Service-based communication.
- **Dynamic Styling**: Conditional classes and directive-based styling (`fully-booked`, `discounted-room`).

## 📊 Project Statistics

| Metric          | Value                 |
| --------------- | --------------------- |
| Framework       | Angular 17+           |
| Feature Modules | 5                     |
| Services        | 6+                    |
| Components      | 15+                   |
| Architecture    | Modular & Lazy Loaded |

## 🎨 Screenshots

> _Placeholder for project screenshots_

**Hotel Listing**: _Search and filter available properties_

<!-- ![Hotel Listing](screenshots/hotel-list.png) -->

**Admin Dashboard**: _Manage assets and view revenue stats_

<!-- ![Admin Dashboard](screenshots/admin-dashboard.png) -->

**Booking Wizard**: _Step-by-step reservation process_

<!-- ![Booking Wizard](screenshots/booking-wizard.png) -->

## 🔗 API Integration

The application uses local JSON files to simulate a RESTful API:

- `hotels.json` & `rooms.json`: Inventory data.
- `bookings.json`: Transactional data.
- `users.json`: User profiles and authentication.

## ✨ Key Highlights

- ✅ **Dark/Light Mode Ready**: SCSS variables structured for theming.
- ✅ **Secure**: Role-based access control (Admin vs User).
- ✅ **Performant**: OnPush change detection strategies and trackBy functions.
- ✅ **Interactive**: Hover effects, snackbar notifications, and dialog confirmations.

## 🎓 Learning Outcomes

This project showcases:

- Building complex forms with validation.
- Managing application state without external libraries (NgRx).
- Implementing a responsive, professional UI with Angular Material.
- Architecting a scalable codebase for long-term maintenance.
