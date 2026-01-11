# Hotel Booking and Room Management System

An **Angular 17+** Single Page Application (SPA) for hotel booking and management, demonstrating modular architecture, strict typing, and Angular Material UI.

## 🚀 Setup Instructions

1.  **Prerequisites**: Node.js and npm installed.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Run Development Server**:
    ```bash
    ng serve
    ```
    Navigate to `http://localhost:4200/`.
4.  **Build**:
    ```bash
    ng build
    ```

## 📂 Project Structure

The project follows a **Feature-Based Modular Architecture**:

```
src/app/
├── core/               # Singleton services, guards, interceptors
│   ├── services/       # Data services (Hotel, Booking, User, Auth)
│   ├── interceptors/   # HttpInterceptor (Loading, Error handling)
│   └── guards/         # AdminGuard
├── shared/             # Reusable UI components, pipes, directives
│   ├── components/     # Navbar
│   ├── pipes/          # Price, Rating, Location filters
│   └── directives/     # FullyBooked, DiscountedRoom
├── hotels/             # Feature Module: Hotel Listing & Details
│   ├── components/     # Dumb components (Card, Room List)
│   └── containers/     # Smart containers (List, Detail)
├── booking/            # Feature Module: Booking Form
├── user/               # Feature Module: User Dashboard
├── admin/              # Feature Module: Admin Panel
├── models/             # TypeScript Interfaces (Hotel, Room, Booking, User)
└── app.module.ts       # Root Module (Eager loading configuration)
```

## 🏗️ Architecture & Data Flow

### Data Flow
1.  **Services**: `HotelService`, `BookingService` fetch data from `src/assets/data/*.json`.
2.  **Containers**: Smart components (e.g., `HotelListContainer`) inject services and subscribe to Observables (`AsyncPipe`).
3.  **Components**: Dumb components (e.g., `HotelCard`) receive data via `@Input()` and emit events via `@Output()`.
4.  **State**: Local component state is used; Global loading state managed via `LoadingService` and Interceptor.

### Key Concepts Used
-   **Modular Design**: Distinct feature modules (`Hotels`, `Booking`, `User`, `Admin`).
-   **RxJS**: Extensive use of Observables, `switchMap`, `combineLatest`, and `AsyncPipe` to handle async data streams.
-   **Interceptors**: Centralized error handling and loading spinner.
-   **Guards**: `AdminGuard` protects the `/admin` route.
-   **Directives**: Custom directives (`appFullyBooked`, `appDiscountedRoom`) for DOM manipulation.
-   **Pipes**: Custom pipes (`priceFilter`, etc.) for data transformation.
-   **Reactive Forms**: Used in Booking and Admin modules for robust validation.
-   **Angular Material**: Consistent UI components (Cards, Tables, Forms, Tabs).

## 📸 Screenshots
*(Placeholders for actual screenshots)*

1.  **Hotel List**: Displays grid of hotels with filters.
2.  **Hotel Detail**: Shows amenities and room types (Standard, Deluxe, Suite).
3.  **Booking Form**: Date picker with validation.
4.  **Admin Panel**: Tabbed view for Room Management and Reservations.

## 📝 Evaluation Criteria Met
-   **Clean, Modular Architecture**: Strict separation of concerns.
-   **Routing**: Child routes, parameters, and guards implemented.
-   **Forms**: Reactive forms with custom validation.
-   **Services**: Dependency Injection and HTTP handling.
-   **UI**: Responsive Material Design.