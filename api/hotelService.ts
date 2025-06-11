
import { Hotel } from '@/types/Hotel';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth } from 'firebase/auth';
import app from '../../focus-frontend/app/firebase/firebase';
import axios from 'axios';

// const API_URL = "http://10.0.2.2:8080/api/hotel";

const API_URL = "http://localhost:8080/api/hotel";

const auth = getAuth(app);

const saveLovedHotelsLocal = async (lovedHotels: string[]) => {
    try {
        await AsyncStorage.setItem('lovedHotels', JSON.stringify(lovedHotels));
    } catch (e) {
        console.error('Failed to save loved hotels to AsyncStorage', e);
        throw e;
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


const sendLovedHotelsUpdateToServer = async (hotelId: string, action: "add" | "remove"): Promise<string[]> => { // שינוי כאן
    try {
        const userId = getAuthUserId();
        if (!userId) {
            throw new Error("User not authenticated. Cannot update loved hotels.");
        }
        const response = await axios.patch(`${API_URL}api/user/favorites/${userId}`, {
            hotelId: hotelId,
            action: action,
        });

        console.log(`Successfully ${action}ed hotel ${hotelId} on server. Response:`, response.data);
        return response.data.updatedList;
    } catch (error: any) {
        console.warn(`Failed to send ${action} favorite update to server for hotel ${hotelId}:`, error.message || error);
        throw error;
    }
};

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



const getHotelByIdFromServer = async (hotelId: string): Promise<Hotel> => {
    try {
        const response = await axios.get(`${API_URL}/${hotelId}`);
        // return response.data.data;
        return response.data;
        
    } catch (error: any) {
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

export const toggleLovedHotel = async (
    hotelId: string,
    isCurrentlyLoved: boolean,
    currentLovedHotels: string[]
): Promise<string[]> => {
    const action = isCurrentlyLoved ? 'remove' : 'add';


    const locallyUpdatedHotels = isCurrentlyLoved
        ? currentLovedHotels.filter((id) => id !== hotelId)
        : [...currentLovedHotels, hotelId];
    await saveLovedHotelsLocal(locallyUpdatedHotels);
    const userId = getAuthUserId();

    if (userId) {
        try {
            const serverResponseLovedHotels = await sendLovedHotelsUpdateToServer(hotelId, action);
            await saveLovedHotelsLocal(serverResponseLovedHotels);
            return serverResponseLovedHotels;
        } catch (error: any) {
            await saveLovedHotelsLocal(currentLovedHotels);
            throw error;
        }
    } else {
        console.log("User not authenticated, skipping server update for loved hotels.");
        return locallyUpdatedHotels;
    }
};

export const addHotelToFavorites = async (hotelId: string): Promise<string[]> => {
    try {
        const lovedHotels = await getLovedHotelIdsLocal();
        const isCurrentlyLoved = lovedHotels.includes(hotelId);

        if (isCurrentlyLoved) {
            return lovedHotels;
        }

        return await toggleLovedHotel(hotelId, false, lovedHotels);
    } catch (error: any) {
        console.error("Failed to add hotel to favorites:", error);
        throw error;
    }
};

export const removeHotelFromFavorites = async (hotelId: string): Promise<string[]> => {
    try {
        const lovedHotels = await getLovedHotelIdsLocal();
        const isCurrentlyLoved = lovedHotels.includes(hotelId);

        if (!isCurrentlyLoved) {
            return lovedHotels;
        }

        return await toggleLovedHotel(hotelId, true, lovedHotels);
    } catch (error: any) {
        console.error("Failed to remove hotel from favorites:", error);
        throw error;
    }
};

export const getHotelById = async (hotelId: string): Promise<Hotel> => {
    try {
        const foundHotel = await getHotelByIdFromServer(hotelId);
        const lovedIds = await getLovedHotelIdsLocal();
        return { ...foundHotel, isFavorite: lovedIds.includes(hotelId) };
    } catch (error: any) {
        console.error("Error in getHotelById:", error);
        throw error;
    }
};

export const getAllHotels = async (page: number = 1, limit: number = 10,city:string): Promise<Hotel[]> => {
    try {
        const hotels = await getHotelsFromServer(page, limit,city);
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
