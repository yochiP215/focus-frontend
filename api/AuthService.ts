import axios from 'axios';

const API_URL = "http://localhost:8080/focus/";

export const getUser = async (id: string) => {
    try {
        const response = await axios.post(`${API_URL}/api/user`, { id });
        return response.data;
    } catch (error) {
        console.error('Error provide user:', error);
        throw new Error('Failed to provide user');
    }
};

export const updateUserDetails = async (uid: string, updatedDetails: {
    firstName: string;
    lastName: string;
    address: string;
}) => {
    try {
        const response = await axios.put(`${API_URL}/updateUser`, updatedDetails, {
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
        const response = await axios.post(
            `${API_URL}/send-code`,
            { email },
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
            `${API_URL}/verify-code`,
            { email, code },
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
