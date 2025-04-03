import axios from "axios"
const baseUrl = "https:/api/user";

   const updateLocationOnServer = async (latitude: number, longitude: number) => {
    try {
      const response = await axios.post('baseUrl/updateLocation', {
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