import axios from 'axios';

const API_URL = "http://localhost:8080/focus/";

export const getHotelNamesFromServer = async (searchText: string) => {
    try {
        const response = await axios.post(
            `${API_URL}/api/hotels/search`,
            { query: searchText },
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data; 
    } catch (error) {
        console.error('Error fetching hotel names:', error);
        throw new Error('Failed to fetch hotel names');
    }
};
