import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
// const API_URL = "http://10.0.2.2:8080/api/review";

const API_URL = "http://localhost:8080/api/review";
import { Comment } from '../types/Comment';
import { Review } from '../types/Review';
export const fetchReviewsHotels = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
};


export const fetchAllReviewsByHotelId = async (hotelId: string, limit: number, offset: number) => {
  try {
    const url = `${API_URL}/by-hotel/${hotelId}`;
    console.log("Fetching reviews from URL:", url);
    const response = await axios.get(url, {
      params: { 
        limit, 
        offset 
      }
    });
    console.log("Fetched reviews:", response.data.data);
    
    return response.data.reviews;

  } catch (error) {
    console.error(`Error fetching reviews for hotel ${hotelId}:`, error);
    throw error;
  }
};

interface FetchReviewsParams {
  hotelId: string;
  rating?: number | null;
  limit?: number;
  page?: number;
}

export const fetchReviewsByHotelId = async ({ hotelId, rating, limit, page }: FetchReviewsParams) => {
  try {
    const params = {
      hotelId,
      limit,
      page,
      ...(rating ? { rating } : {})
    };
    const response = await axios.get(`${API_URL}/getReviewsByRating/`, {
      params: params
    });
    return response.data.data;

  } catch (error) {
    console.error("Failed to fetch reviews:", error);
    throw error;
  }
};
// ממשק שמתאר את הפרמטרים שהפונקציה צריכה
interface DeleteReviewParams {
  reviewId: string;
  userId: string;
}

export const deleteReview = async ({ reviewId, userId }: DeleteReviewParams) => {
  try {
    const response = await axios.delete(
      `${API_URL}/${reviewId}/`, 
      {
        headers: {
          'x-user-uid': userId
        }
      }
    );
    return response.data.message;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      if (status === 403) {
        console.error('Authorization error: User is not permitted to delete this review.');
      } else if (status === 404) {
        console.error('Review not found.');
      }
    }
    console.error(`Failed to delete review ${reviewId}:`, error);
    throw error;
  }
};
