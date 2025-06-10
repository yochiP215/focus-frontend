import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth, signOut } from 'firebase/auth';
import app from '@/app/firebase/firebase';
import axios from 'axios';

// const API_BASE_URL = "http://10.0.2.2:8080/api/user";
const API_BASE_URL = "http://localhost:8080/api/user";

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
        const currentUser = auth.currentUser;
        if (!currentUser) {
            throw new Error("No user currently logged in.");
        }
        const userId = currentUser.uid;
        await axios.delete(`${API_BASE_URL}/user/${userId}`);
        console.log("User account successfully deleted on server.");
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