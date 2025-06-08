import axios from 'axios';

const API_URL = "http://localhost:8080/focus/";

export const getUser = async (id: string) => {
    try {
        const response = await axios.get(`${API_URL}/api/user/getUserDetails/`, {
            headers: {
                userId: id,
            },
        });
        return response.data.data;
    } catch (error) {
        console.error('Error fetching user:', error);
        throw new Error('Failed to fetch user');
    }
};


export const updateUserDetails = async (uid: string, updatedDetails: {
    firstName: string;
    lastName: string;
    address?: string;
    imageUrl?: string;
}) => {
    try {
        const payload = {
            id: uid,
            first_name: updatedDetails.firstName,
            last_name: updatedDetails.lastName,
            address: updatedDetails.address,
            profile_picture: updatedDetails.imageUrl
        };
        const response = await axios.post(`${API_URL}/api/user/addOrUpdateUser/`, payload, {
            headers: {
                Authorization: `Bearer ${uid}`,
                'Content-Type': 'application/json',
            }
        });

        return response.data;
    } catch (error) {
        console.error('Error updating user details:', error);
        throw new Error('Failed to update user details');
    }
};
export const sendVerificationCode = async (email: string) => {
    try {
        const response = await axios.get(
            `${API_URL}/api/auth/getOTP/${email}`,  // שים לב: GET ופרמטר ב-URL
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error sending verification code:', error);
        throw new Error('Failed to send verification code');
    }
};
export const verifyCode = async (email: string, code: string) => {
    try {
        const response = await axios.post(
            `${API_URL}/api/auth/verifyOTP/`,
            { email, otp: code },  // חשוב לשלוח 'otp' במקום 'code'
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error verifying code:', error);
        throw new Error('Failed to verify code');
    }
};