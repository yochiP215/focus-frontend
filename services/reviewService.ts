import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
const API_URL = "https://api/reviews";
import { Comment } from '../types/Comment';
import { Review } from '../types/Review';
export const fetchReviewsHotels = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
};

export const fetchReviewsByHotelId1 = async (hotelId: string, limit:number, offset:number) => {
  try {
    const response = await axios.get(API_URL, {
      params: { hotelId,limit,offset }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
};

export const fetchReviewsByHotelId2 = async ({ hotelId, filterRating, limit, offset }
  :
  {
    hotelId: string;
    filterRating?: number | null;
    limit: number;
    offset: number;
  }): Promise<Review[]> => {
  try {
    const response = await axios.get<Review[]>(API_URL, {
      params: {
        hotelId,
        limit,
        offset,
        ...(filterRating ? { filterRating } : {}) 
      }
    });

    return response.data; 
  } catch (error) {
    console.error("Failed to fetch reviews:", error);
    throw error; 
  }
};
export const deleteReview = async (reviewId: string) => {
  try {
    const response = await axios.delete(`${API_URL}/${reviewId}`);
    return response.data;
  } catch (error) {
    console.error('Failed to delete review:', error);
    throw error;
  }
};

