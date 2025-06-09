import axios from 'axios';
const API_URL = "http://10.0.2.2:8080/api/hotel"; 
//בשביל הדמה 
export const fetchHotels = async (
  offset = 0,
  limit = 10
) => {
  try {
    const response = await axios.get(`${API_URL}/hotels`, {
      params: {
        _start: offset,
        _limit: limit,
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching hotels:', error);
    throw error;
  }
};


export const fetchSearchHotels = async (userId: string) => {
  try {
    const response = await axios.get(`${API_URL}/users/${userId}/search-hotels`);
    return response.data;
  } catch (error) {
    console.error('Error fetching search hotels:', error);
    throw error;
  }
}
//❤️
// export const fetchHotelsBySearch = async ( limit?:number, page?:number,query:string) => {
//   try {
//     const params = {
//       query: query,
//       limit: limit,
//       page: page,
//     };
//     const response = await axios.get(`${API_URL}/getHotelsBySearch/`, { params });
//     return response.data.data;
//   } catch (error) {
//     console.error('Error fetching hotels:', error);
//     throw error;
//   }
// };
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
