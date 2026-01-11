export interface Room {
  id: number;
  hotelId: number;
  type: 'standard' | 'deluxe' | 'suite';
  price: number;
  isAvailable: boolean;
  isDiscounted: boolean;
}
