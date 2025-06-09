import axios from 'axios';

const API_URL = "http://10.0.2.2:8080/api/hotel";
// const API_URL = "http://localhost:8080/api/hotel";

export const getSearches= async (
    searchText: string,
    page: number = 1,
    limit: number = 10
) => {
    try {
        const response = await axios.get(`${API_URL}/getHotelsBySearch/`, {
            params: {
                query: searchText,
                page,
                limit,
            },
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data.data;
    } catch (error) {
        console.error('Error fetching hotel names:', error);
        throw new Error('Failed to fetch hotel names');
    }
};
