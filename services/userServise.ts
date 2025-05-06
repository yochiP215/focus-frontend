import axios from "axios"
const API_URL = "https://api/user";

 export  const updateLocationOnServer = async (latitude: number, longitude: number) => {
    try {
      const response = await axios.post('API_URL/updateLocation', {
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

  export  const fetchUserByHotelId = async (userId: string) => {
    try {
      const response = await axios.get(API_URL, {
        params: { userId }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  };
