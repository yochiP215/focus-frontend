import axios from 'axios';

const API_URL = "http://localhost:8080/focus/";

export const checkIfEmailExists = async (email: string) => {
    try {
        const response = await axios.post(`${API_URL}/checkEmail`, { email });
        return response.data.exists;
    } catch (error) {
        console.error('Error checking email:', error);
        throw new Error('Failed to check email');
    }
};

export const updateUserDetails = async (token: string, updatedDetails: {
    firstName: string;
    lastName: string;
    address: string;
}) => {
    try {
        const response = await axios.put(`${API_URL}/updateUser`, updatedDetails, {
            headers: {
                Authorization: `Bearer ${token}`, 
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error updating user details:', error);
        throw new Error('Failed to update user details');
    }
};