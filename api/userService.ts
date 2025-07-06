/*
 * Service for all user-related API operations.
 * Handles fetching/updating user profiles, logout, and full account deletion.
 * Uses Axios interceptors for auth and global error handling.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth, signOut, deleteUser, User } from 'firebase/auth';
import app from '@/app/firebase/firebase';
import axios from 'axios';
const API_BASE_URL = "http://10.0.2.2:8080/api/user";
// const API_BASE_URL = "http://localhost:8080/api/user";

const auth = getAuth(app);

/** (Internal) Gets the current user's Firebase JWT. */
const getAuthToken = async (): Promise<string | null> => {
    try {
        if (auth.currentUser) {
            const token = await auth.currentUser.getIdToken();
            return token;
        }
        return null;
    } catch (error) {
        console.error("Error getting Firebase auth token:", error);
        return null;
    }
};

/** Axios interceptor to automatically add the auth token to requests. */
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

/** Axios interceptor for global API error handling. Throws a standardized error. */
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

/**
 * Permanently deletes a user account.
 * This process involves two steps:
 * 1. Deleting user data from the custom backend server.
 * 2. Deleting the user from Firebase Authentication.
 * @returns {Promise<void>} Resolves on successful deletion.
 * @throws {Error} Throws if no user is logged in, re-authentication is required, or if deletion fails.
 */
export const deleteUserAccount = async (): Promise<void> => {
    const currentUser: User | null = auth.currentUser;
    if (!currentUser) {
        throw new Error("No user is currently logged in.");
    }
    const userId = currentUser.uid;
    try {

        await axios.delete(`${API_BASE_URL}/${userId}`, {
            headers: {
                'x-user-uid': userId,
            },
        });
        console.log("User data successfully deleted from your server.");
        await deleteUser(currentUser);
        console.log("User account permanently deleted from Firebase Authentication.");

    } catch (error: any) {
        console.error("Failed to delete user account:", error);
        if (error.code === 'auth/requires-recent-login') {
            throw new Error("This operation is sensitive and requires recent authentication. Please sign out and sign in again before deleting your account.");
        }
        if (axios.isAxiosError(error)) {
            throw new Error(error.response?.data?.message || "Failed to delete data from server.");
        }
        throw error;
    }
};

/**
 * Logs the user out.
 * Signs the user out from Firebase and clears all data from AsyncStorage.
 * @returns {Promise<void>} Resolves when logout is complete.
 * @throws {Error} Throws if the logout process fails.
 */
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

/**
 * Fetches user details from the server by UID.
 * @param {string} id - The user's UID.
 * @returns {Promise<any | null>} A promise resolving to the user data object, or `null` if not found (404).
 * @throws {Error} Throws on other API errors.
 */
export const getUser = async (id: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/getUserDetails`, {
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

/**
 * Adds or updates user details on the server.
 * @param {string} uid - The user's UID to update.
 * @param {object} updatedDetails - The updated user information.
 * @param {string} updatedDetails.firstName - The first name.
 * @param {string} updatedDetails.lastName - The last name.
 * @param {string} [updatedDetails.address] - The address (optional).
 * @param {string} [updatedDetails.imageUrl] - Profile picture URL (optional).
 * @returns {Promise<any>} A promise resolving with the server's response.
 * @throws {Error} Throws if the update fails.
 */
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
        const response = await axios.post(`${API_BASE_URL}/addOrUpdateUser/`, payload, {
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