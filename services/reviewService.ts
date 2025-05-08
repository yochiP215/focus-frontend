import axios from "axios";

const API_URL = "https://api/reviews"; 

export  const fetchReviewsByHotelId = async (hotelId: string) => {
  try {
    const response = await axios.get(API_URL, {
      params: { hotelId }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
};