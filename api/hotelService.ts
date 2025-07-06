/*
 * Service for all hotel-related API operations.
 * Handles fetching hotels/rooms, managing local favorites,
 * and auto-attaching auth tokens to requests via Axios interceptors.
 */

import { Hotel, RoomType } from '@/types/Hotel';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth } from 'firebase/auth';
import app from '../../focus-frontend/app/firebase/firebase';
import axios from 'axios';

const API_URL = "http://10.0.2.2:8080/api/hotel";
// const API_URL = "http://localhost:8080/api/hotel";

const auth = getAuth(app);

// Internal interface for raw API room data.
interface ApiRoom {
    id: string;
    hotelId: string;
    name: string;
    price: number;
    features: { icon: string, text: string }[];
}

/**
 * Fetches rooms for a specific hotel.
 * @param {string} hotelId - The hotel's ID.
 * @returns {Promise<RoomType[]>} Array of rooms. Returns an empty array on 404.
 * @throws {Error} Throws on other API errors.
 */
export const getHotelRooms = async (hotelId: string): Promise<RoomType[]> => {
    try {
        const response = await axios.get(`${API_URL}/${hotelId}/rooms`);
        const apiRooms: ApiRoom[] = response.data.rooms || [];

        // Map API data to the app's RoomType structure
        return apiRooms.map(room => ({
            id: room.id,
            name: room.name,
            pricePerNight: Number(room.price),
            details: room.features
        }));
    } catch (error: any) {
        if (error.message?.includes('404')) {
            return []; // Gracefully handle not found
        }
        throw error;
    }
};

/** (Internal) Loads favorite hotel IDs from AsyncStorage. */
const getLovedHotelIdsLocal = async (): Promise<string[]> => {
    try {
        const lovedHotelsJson = await AsyncStorage.getItem('lovedHotels');
        return lovedHotelsJson ? JSON.parse(lovedHotelsJson) : [];
    } catch (e) {
        console.error('Failed to load loved hotels from storage:', e);
        return [];
    }
};

/** (Internal) Gets the current Firebase user's UID. */
const getAuthUserId = (): string => auth.currentUser?.uid || "";

/** (Internal) Gets the current user's Firebase JWT. */
const getAuthToken = async (): Promise<string | null> => {
    if (!auth.currentUser) return null;
    try {
        return await auth.currentUser.getIdToken();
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
    return config;
});

/** Axios interceptor for global API error handling. Throws a standardized error. */
axios.interceptors.response.use(
    response => response,
    error => {
        const message = error.response?.data?.message || error.message || 'An unknown network error occurred.';
        return Promise.reject(new Error(message));
    }
);

/** (Internal) Fetches a paginated list of hotels by city. */
const getHotelsFromServer = async (page = 1, limit = 10, city = "jerusalem"): Promise<Hotel[]> => {
    try {
        const response = await axios.get(`${API_URL}/getHotelsBySearch`, {
            params: { query: city, page, limit }
        });
        return response.data.data?.hotels ?? [];
    } catch (error) {
        console.error("Error fetching hotels:", error);
        throw error;
    }
};

/** (Internal) Fetches full data for the user's favorite hotels. */
const getFavoriteHotelsFromServer = async (): Promise<Hotel[]> => {
    const userId = getAuthUserId();
    const response = await axios.get(`${API_URL}/users/${userId}/favorites/full-data`);
    return response.data.favoriteHotels || [];
};

/** Retrieves favorite hotel IDs from local storage. */
export const getLovedHotelIds = (): Promise<string[]> => getLovedHotelIdsLocal();

/**
 * Fetches hotels by city and adds the 'isFavorite' flag based on local storage.
 * @returns {Promise<Hotel[]>} Array of hotels, each with an `isFavorite` flag.
 */
export const getAllHotels = async (page = 1, limit = 10, city: string): Promise<Hotel[]> => {
    const [hotels, lovedIds] = await Promise.all([
        getHotelsFromServer(page, limit, city),
        getLovedHotelIdsLocal()
    ]);
    return hotels.map(hotel => ({ ...hotel, isFavorite: lovedIds.includes(hotel.id) }));
};

/**
 * Fetches the user's favorite hotels and adds 'isFavorite: true' to each.
 * @returns {Promise<Hotel[]>} Array of favorite hotels.
 */
export const getFavoriteHotels = async (): Promise<Hotel[]> => {
    const favoriteHotels = await getFavoriteHotelsFromServer();
    return favoriteHotels.map(hotel => ({ ...hotel, isFavorite: true }));
};