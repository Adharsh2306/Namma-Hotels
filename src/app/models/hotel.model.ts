export interface Amenity {
  name: string;
  icon: string;
}

export interface Review {

  userName: string;

  rating: number;

  comment: string;

  date: string;

}



export interface Attraction {



  name: string;



  distance: string;



  type: string;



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



  reviewsList?: Review[];



  attractions?: Attraction[];



}




