export interface Amenity {
  name: string;
  icon: string;
}

export interface Hotel {
  id: number;
  name: string;
  location: string;
  priceRange: string;
  rating: number;
  amenities: Amenity[];
  description: string;
  imageUrl: string;
  policies: string[];
  reviews: number;
}
