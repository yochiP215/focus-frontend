export interface Hotel {

  id: string;
  name: string;
  city: string;
  country: string;
  imageUrl: string;
  pictures: string[];
  rating: number;
  averageRating: number;
  popularityScore: number;
  isFavorite: boolean;
  location: {
    latitude: number;
    longitude: number;
  };
  // reviews: JSON;
}




