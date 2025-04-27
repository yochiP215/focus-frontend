import axios from 'axios';

const API_URL = "http://localhost:8080/focus/";

export const getUser = async (id: string) => {
    try {
        const response = await axios.post(`${API_URL}api/user`, { id });
        return response.data;
    } catch (error) {
        console.error('Error provide user:', error);
        throw new Error('Failed to provide user');
    }
};
export const addReviewToHotel = async (hotel: string, review: any) => {
    try {
        const response = await axios.post(`${API_URL}api/addReview`, { hotel, review });
        return response.data;
    } catch (error) {
        console.error('Error adding review:', error);
        throw new Error('Failed to add review');
    }
};