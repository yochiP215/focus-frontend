import axios from 'axios';

// const API_URL = "http://10.0.2.2:8080/api/hotel";

const API_URL = "http://localhost:8080/api/hotel"; 




export const fetchSearchHotels = async (userId: string) => {
  try {
    const response = await axios.get(`${API_URL}/users/${userId}/search-hotels`);
    return response.data;
  } catch (error) {
    console.error('Error fetching search hotels:', error);
    throw error;
  }
}

export const fetchHotelsBySearch = async ({
  query,
  limit,
  page,
}: {
  query: string;
  limit?: number;
  page?: number;
}) => {
  try {
    const params = {
      query,
      limit,
      page,
    };
    const response = await axios.get(`${API_URL}/getHotelsBySearch/`, { params });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching hotels:', error);
    throw error;
  }
};
