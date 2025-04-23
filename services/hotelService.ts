import axios from 'axios';

const API_URL = 'http://localhost:3001'; 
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

// export const fetchHotels = async ( latitude?: number, longitude?: number) => {
//   try {
//     const response = await axios.get(`${API_URL}/hotels`, {
//       params: { latitude, longitude }
//     });
//     return response.data;
//   } catch (error) {
//     console.error('Error fetching hotels:', error);
//     throw error;
//   }
// };

//בשביל האמיתי עם השרת 
// export const fetchHotels = async (
//   latitude?: number,
//   longitude?: number,
//   offset = 0,
//   limit = 10
// ) => {
//   try {
//     const response = await axios.get(`${API_URL}/hotels`, {
//       params: { latitude, longitude, offset, limit }
//     });
//     return response.data;
//   } catch (error) {
//     console.error('Error fetching hotels:', error);
//     throw error;
//   }
// };
export const fetchLovedHotels = async (userId: string) => {
  try {
    const response = await axios.get(`${API_URL}/users/${userId}/loved-hotels`);
    return response.data;
  } catch (error) {
    console.error('Error fetching loved hotels:', error);
    throw error;
  }
};

export const toggleLoveHotel = async (userId: string, hotelId: string, action: 'add' | 'remove') => {
  try {
    await axios.post(`${API_URL}/users/${userId}/loved-hotels`, { hotelId, action });
  } catch (error) {
    console.error('Error updating loved hotels:', error);
    throw error;
  }
};
export const fetchSearchHotels =async(userId:string) => {
  try {
    const response = await axios.get(`${API_URL}/users/${userId}/search-hotels`);
    return response.data;
  } catch (error) {
    console.error('Error fetching search hotels:', error);
    throw error;
  }
}

