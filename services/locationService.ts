import axios from "axios"

// const API_URL = "http://10.0.2.2:8080/api/user";

const API_URL = "http://localhost:8080/api/user";

   const updateLocationOnServer = async (latitude: number, longitude: number) => {
    try {
      const response = await axios.post('{API_URL}/updateLocation', {
        userId: 'user-id-here', 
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
  export default updateLocationOnServer;