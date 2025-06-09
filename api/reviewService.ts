import axios from 'axios';

const API_URL = "http://10.0.2.2:8080api/review"


export const addReviewToHotel = async (
    hotelId: string,
    review: {
        rating: number;
        text: string;
        pictures: string[];
    },
    userId: string
) => {
    try {
        const response = await axios.post(
            `${API_URL}/addReview`,
            {
                hotelId,
                rating: review.rating,
                text: review.text,
                pictures: review.pictures,
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    userId: userId,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error adding review:', error);
        throw error;
    }
};