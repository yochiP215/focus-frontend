
export interface qa {
  question: string;
  answer: string;
}
export interface RoomType {
  id: string;
  name: string;
  pricePerNight: number;
  details: RoomDetail[];
}
export interface RoomDetail {
  icon: string;
  text: string;
}
export interface rules {
  text: string;
  icon: string;
}
export interface highlights {
  text: string;
  icon: string;
}
export interface FacilityCategory {
  category: string;
  icon: string;
  items: string[];
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  country: string;
  imageUrl: string;
  pictures: string[];
  rating: number;
  reviews: string[];
  popularityScore: number;
  isFavorite: boolean;
  location: {
    latitude: number;
    longitude: number;
  };
  qa?: qa[];
  description?: string;
  roomTypes?: RoomType[];
  rules?: rules[];
  highlights?: highlights[];
  facilities_by_category?: FacilityCategory[]; 
}
