import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth, signOut } from 'firebase/auth';
import app from '@/app/firebase/firebase';
import axios from 'axios';

const API_BASE_URL = "http://YOUR_COMPUTER_IP_ADDRESS:8080/api";

const auth = getAuth(app);

const getAuthToken = async (): Promise<string | null> => {
    try {
        if (auth.currentUser) {
            const token = await auth.currentUser.getIdToken(true);
            return token;
        }
        return null;
    } catch (error) {
        console.error("Error getting Firebase auth token:", error);
        return null;
    }
};

axios.interceptors.request.use(async (config) => {
    const token = await getAuthToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers['Content-Type'] = 'application/json';
    return config;
}, (error) => {
    return Promise.reject(error);
});

axios.interceptors.response.use((response) => {
    return response;
}, (error) => {
    let errorMessage = "An unknown error occurred.";
    if (error.response) {
        const { status, data } = error.response;
        errorMessage = data?.message || `Server responded with status ${status}`;
    } else if (error.request) {
        errorMessage = 'Network error: No response from server. Please check your connection.';
    } else {
        errorMessage = `Request setup error: ${error.message}`;
    }
    console.error('API Error:', errorMessage, error.config?.url);
    return Promise.reject(new Error(errorMessage));
});


export const deleteUserAccount = async (): Promise<void> => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/user`);
        console.log("User account successfully deleted on server.", response.data);
    } catch (error) {
        console.error("Failed to delete user account on server:", error);
        throw error;
    }
};


export const logoutUser = async (): Promise<void> => {
    try {
        await signOut(auth);
        await AsyncStorage.clear();
        console.log("User signed out and local data cleared.");
    } catch (error) {
        console.error("Error during logout:", error);
        throw new Error("An error occurred during logout. Please try again.");
    }
};