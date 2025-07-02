import { Hotel, RoomType } from '@/types/Hotel';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth } from 'firebase/auth';
import app from '../../focus-frontend/app/firebase/firebase';
import axios from 'axios';

// const API_URL = "http://10.0.2.2:8080/api/hotel";

const API_URL = "http://localhost:8080/api/hotel";

const auth = getAuth(app);

interface ApiRoom {
    id: string;
    hotelId: string;
    name: string;
    price: number;
    features: { icon: string, text: string }[];
}

export const getHotelRooms = async (hotelId: string): Promise<RoomType[]> => {
    try {
        console.log(`Fetching rooms for hotelId: ${hotelId}`);
        const response = await axios.get(`${API_URL}/${hotelId}/rooms`);

        const apiRooms: ApiRoom[] = response.data.rooms || [];

        const formattedRooms: RoomType[] = apiRooms.map(room => ({
            id: room.id,
            name: room.name,
            pricePerNight: Number(room.price),
            details: room.features
        }));

        return formattedRooms;
    } catch (error: any) {
        console.error(`Error fetching rooms for hotel ${hotelId}:`, error.message);
        if (error.message && error.message.includes('404')) {
            return [];
        }
        throw error;
    }
};


const getLovedHotelIdsLocal = async (): Promise<string[]> => {
    try {
        const lovedHotelsJson = await AsyncStorage.getItem('lovedHotels');
        return lovedHotelsJson ? JSON.parse(lovedHotelsJson) : [];
    } catch (e) {
        console.error('Failed to retrieve loved hotels from AsyncStorage:', e);
        return [];
    }
};

const getAuthUserId = (): string => {
    return auth.currentUser?.uid || "";
};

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
    if (error.response) {
        const { status, data } = error.response;
        let errorMessage = data.message || `Server responded with status ${status}`;
        console.error(`Axios Interceptor Error: Status ${status}, Message: ${errorMessage}`, data);
        throw new Error(errorMessage);
    } else if (error.request) {
        console.error('Axios Interceptor Error: No response received from server', error.request);
        throw new Error('Network error: No response from server.');
    } else {
        console.error('Axios Interceptor Error: Request setup error', error.message);
        throw new Error(`Request error: ${error.message}`);
    }
});

const getHotelsFromServer = async (
    page: number = 1,
    limit: number = 10,
    city: string = "jerusalem"
): Promise<Hotel[]> => {
    console.log(`Fetching hotels from server: page=${page}, limit=${limit}, city=${city}`);
    try {
        const response = await axios.get(`${API_URL}/getHotelsBySearch`, {
            params: { query: city, page, limit }
        });

        const hotels = response.data.data?.hotels ?? [];
        return hotels;
    } catch (error: any) {
        console.error("Error fetching hotels:", error);
        throw error;
    }
};

const getFavoriteHotelsFromServer = async (): Promise<Hotel[]> => {
    try {
        const userId = getAuthUserId();
        const response = await axios.get(`${API_URL}users/${userId}/favorites/full-data`);
        return response.data.favoriteHotels || [];
    } catch (error: any) {
        throw error;
    }
};


export const getLovedHotelIds = async (): Promise<string[]> => {
    return getLovedHotelIdsLocal();
};


export const getAllHotels = async (page: number = 1, limit: number = 10, city: string): Promise<Hotel[]> => {
    try {
        const hotels = await getHotelsFromServer(page, limit, city);
        const lovedIds = await getLovedHotelIdsLocal();
        return hotels.map(hotel => ({ ...hotel, isFavorite: lovedIds.includes(hotel.id) }));
    } catch (error: any) {
        console.error("Error in getAllHotels:", error);
        throw error;
    }
};

export const getFavoriteHotels = async (): Promise<Hotel[]> => {
    try {
        const favoriteHotels = await getFavoriteHotelsFromServer();
        return favoriteHotels.map(hotel => ({ ...hotel, isFavorite: true }));
    } catch (error: any) {
        console.error("Error in getFavoriteHotels:", error);
        throw error;
    }
};

