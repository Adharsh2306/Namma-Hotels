export interface Room {
  id: number;
  hotelId: number;
  type: 'standard' | 'deluxe' | 'suite';
  price: number;
  isAvailable: boolean;
  isDiscounted: boolean;
  capacity: number;
  size: number;
  features: string[];
}