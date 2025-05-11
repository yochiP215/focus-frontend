import axios from 'axios';
const API_URL = "http://localhost:8080/focus/";

export const getSearches = async (search: string) => {
    try {
        const response = await axios.post(`${API_URL}api/search`, { search });
        return response.data;
    } catch (error) {
        console.error("Error fetching  searches:", error);
        throw new Error("Failed to fetch  searches");
    }
};
export const getHotelList = async (search: string) => {
    try {
        const response = await axios.post(`${API_URL}api/hotel`, { search });
        return response.data;
    } catch (error) {
        console.error("Error fetching  hotelList:", error);
        throw new Error("Failed to fetch  hotelList");
    }
};