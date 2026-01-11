export interface Hotel {
  id: number;
  name: string;
  location: string;
  priceRange: string;
  rating: number;
  amenities: string[];
  description: string;
  imageUrl: string;
  policies?: string[];
  reviews?: number;
}