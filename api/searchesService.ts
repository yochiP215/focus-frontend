import axios from 'axios';

const API_URL = "http://localhost:8080/focus/";

export const getHotelNamesFromServer = async (
    searchText: string,
    page: number = 1,
    limit: number = 10
) => {
    try {
        const response = await axios.get(`${API_URL}/api/hotel/getHotelsBySearch/`, {
            params: {
                query: searchText,
                page,
                limit,
            },
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching hotel names:', error);
        throw new Error('Failed to fetch hotel names');
    }
};
