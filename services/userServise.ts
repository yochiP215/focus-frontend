import axios from "axios"
const API_URL = "http://10.0.2.2:8080/api/user";

// const API_URL = "http://localhost:8080/api/user";

 export  const updateLocationOnServer = async (latitude: number, longitude: number) => {
    try {
      const response = await axios.post(`${API_URL}/updateLocation`, {
        userId: 'user-id-here', 
        // userId: currentUser.id באמיתי 
        latitude,
        longitude,
      });

      if (response.status === 200) {
        console.log('Location updated successfully');
      } else {
        console.log('Failed to update location');
      }
    } catch (error) {
      console.log('Error updating location:', error);
    }
  };

  export  const fetchUserByUserId = async (userId: string) => {
    try {
      const response = await axios.get(API_URL, {
        params: { userId }
      });
      return response.data.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  };
//❤️
  export const toggleLoveHotel = async (
    userId: string,
    hotelId: string,
    action: 'add' | 'remove'
  ) => {
    try {
      const response = await axios.patch(
        `${API_URL}/favorites/`,
        {
          hotelId,
          action,
        },
        {
          headers: {
            userId: userId,
          },
        }
      );
      return response.data.updatedList;
    } catch (error) {
      console.error('Error updating loved hotels:', error);
      throw error;
    }
  };

  export const getUserFavorites = async (userId: string) => {
    const response = await axios.get(`${API_URL}/getUserDetails`, {
      headers: { userId }
    });
  
    return  response.data.data.loved_Hotels;
    
  };
  
  
