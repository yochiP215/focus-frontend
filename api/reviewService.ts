import axios from 'axios';


// const API_URL = "http://10.0.2.2:8080/api/review"

 const API_URL = "http://localhost:8080/api/review";



export const addReviewToHotel = async (
    hotelId: string,
    review: {
        rating: number;
        text: string;
        pictures: string[];
    },
    uid: string
) => {
    try {
        console.log("uid before calling addReviewToHotel:", uid);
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
                'x-user-uid': uid,
            },
                    
             
            }
        );
        console.log("this is the uid in service", uid);

        return response.data;
    } catch (error) {
        console.error('Error adding review:', error);
        throw error;
    }
};