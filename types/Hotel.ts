import { Ionicons } from "@expo/vector-icons";
export interface FAQ {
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
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
}
export interface Policy {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
}
export interface Facility {
  icon: keyof typeof Ionicons.glyphMap;
  name: string;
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
  faqs?: FAQ[];
  description?: string;
  roomTypes?: RoomType[];
  policies?: Policy[];
  facilities?: Facility[];
}
