import axios from 'axios';

const API_URL = "http://10.0.2.2:8080/api/user";

const AUTH_API_URL = "http://10.0.2.2:8080/api/auth";

// const API_URL = "http://localhost:8080/api/user";

// const AUTH_API_URL = "http://localhost:8080/api/auth";

export const getUser = async (id: string) => {
    try {
        const response = await axios.get(`${API_URL}/getUserDetails`, {
            headers: {
                'x-user-uid': id,
            },
        });

        return response.data.data;
    } catch (error: any) {
        if (error.response?.status === 404) {
            return null;
        }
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
            first_name: updatedDetails.firstName,
            last_name: updatedDetails.lastName,
            address: updatedDetails.address,
            profile_picture: updatedDetails.imageUrl
        };
        const response = await axios.post(`${API_URL}/addOrUpdateUser/`, payload, {
            headers: {
                'x-user-uid': uid,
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
        console.log("Sending to:", `${AUTH_API_URL}/getOTP/${email}`);
        const response = await axios.get(
            `${AUTH_API_URL}/getOTP/${email}`,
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
            `${AUTH_API_URL}/verifyOTP/`,
            { email, otp: code },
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