import { Hotel } from '@/types/Hotel';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = "http://localhost:8080/focus/";

export const TEMP_HOTELS: Hotel[] = [
    { id: '56', name: 'Sea View Hotel', city: 'Tel Aviv', country: 'Israel', rating: 4.5, imageUrl: 'https://picsum.photos/id/1015/200/200', isFavorite: false, pictures: [], popularityScore: 8, location: { latitude: 32.08959, longitude: 34.77082 }, reviews: [] },
    { id: '57', name: 'Desert Inn', city: 'Eilat', country: 'Israel', rating: 3.8, imageUrl: 'https://picsum.photos/id/152/200/200', isFavorite: false, pictures: [], popularityScore: 8, location: { latitude: 29.5577, longitude: 34.9519 }, reviews: [] },
    { id: '58', name: 'City Center Hotel', city: 'Jerusalem', country: 'Israel', rating: 4.2, imageUrl: 'https://picsum.photos/id/10/200/200', isFavorite: false, pictures: [], popularityScore: 8, location: { latitude: 31.7683, longitude: 35.2137 }, reviews: [] },
    { id: '59', name: 'Historic Boutique', city: 'Jerusalem', country: 'Israel', rating: 4.8, imageUrl: 'https://picsum.photos/id/1020/200/200', isFavorite: false, pictures: [], popularityScore: 9, location: { latitude: 31.777, longitude: 35.234 }, reviews: [] },
    { id: '60', name: 'Luxury Beach Resort', city: 'Herzliya', country: 'Israel', rating: 4.7, imageUrl: 'https://picsum.photos/id/1025/200/200', isFavorite: false, pictures: [], popularityScore: 10, location: { latitude: 32.1678, longitude: 34.805 }, reviews: [] },
    { id: '61', name: 'Tel Aviv Promenade', city: 'Tel Aviv', country: 'Israel', rating: 4.3, imageUrl: 'https://picsum.photos/id/1030/200/200', isFavorite: false, pictures: [], popularityScore: 7, location: { latitude: 32.0799, longitude: 34.7644 }, reviews: [] },
    { id: '62', name: 'Jerusalem Viewpoint', city: 'Jerusalem', country: 'Israel', rating: 4.1, imageUrl: 'https://picsum.photos/id/1035/200/200', isFavorite: false, pictures: [], popularityScore: 6, location: { latitude: 31.782, longitude: 35.219 }, reviews: [] },
    { id: '63', name: 'Eilat Coral Beach', city: 'Eilat', country: 'Israel', rating: 4.6, imageUrl: 'https://picsum.photos/id/1040/200/200', isFavorite: false, pictures: [], popularityScore: 9, location: { latitude: 29.539, longitude: 34.947 }, reviews: [] },
    { id: '64', name: 'Haifa Port Hotel', city: 'Haifa', country: 'Israel', rating: 3.9, imageUrl: 'https://picsum.photos/id/1045/200/200', isFavorite: false, pictures: [], popularityScore: 5, location: { latitude: 32.816, longitude: 34.989 }, reviews: [] },
    { id: '65', name: 'Dead Sea Oasis', city: 'Dead Sea', country: 'Israel', rating: 4.9, imageUrl: 'https://picsum.photos/id/1050/200/200', isFavorite: false, pictures: [], popularityScore: 11, location: { latitude: 31.545, longitude: 35.498 }, reviews: [] },
    { id: '66', name: 'Tiberias Lake Hotel', city: 'Tiberias', country: 'Israel', rating: 4.0, imageUrl: 'https://picsum.photos/id/1055/200/200', isFavorite: false, pictures: [], popularityScore: 6, location: { latitude: 32.793, longitude: 35.532 }, reviews: [] },
    { id: '67', name: 'Ramat Gan Park Inn', city: 'Ramat Gan', country: 'Israel', rating: 3.7, imageUrl: 'https://picsum.photos/id/1060/200/200', isFavorite: false, pictures: [], popularityScore: 4, location: { latitude: 32.076, longitude: 34.810 }, reviews: [] },
    { id: '68', name: 'Ashdod Marina', city: 'Ashdod', country: 'Israel', rating: 3.5, imageUrl: 'https://picsum.photos/id/1065/200/200', isFavorite: false, pictures: [], popularityScore: 3, location: { latitude: 31.786, longitude: 34.646 }, reviews: [] },
    { id: '69', name: 'Netanya Cliffs', city: 'Netanya', country: 'Israel', rating: 4.4, imageUrl: 'https://picsum.photos/id/1070/200/200', isFavorite: false, pictures: [], popularityScore: 8, location: { latitude: 32.327, longitude: 34.858 }, reviews: [] },
    { id: '70', name: 'Acre Old City', city: 'Acre', country: 'Israel', rating: 4.7, imageUrl: 'https://picsum.photos/id/1075/200/200', isFavorite: false, pictures: [], popularityScore: 9, location: { latitude: 32.921, longitude: 35.074 }, reviews: [] },
    { id: '71', name: 'Safed Mystical', city: 'Safed', country: 'Israel', rating: 4.2, imageUrl: 'https://picsum.photos/id/1080/200/200', isFavorite: false, pictures: [], popularityScore: 7, location: { latitude: 32.964, longitude: 35.495 }, reviews: [] },
    { id: '72', name: 'Beer Sheva Desert', city: 'Beer Sheva', country: 'Israel', rating: 3.6, imageUrl: 'https://picsum.photos/id/1083/200/200', isFavorite: false, pictures: [], popularityScore: 3, location: { latitude: 31.251, longitude: 34.791 }, reviews: [] },
    { id: '73', name: 'Caesarea Ancient', city: 'Caesarea', country: 'Israel', rating: 4.8, imageUrl: 'https://picsum.photos/id/1085/200/200', isFavorite: false, pictures: [], popularityScore: 10, location: { latitude: 32.502, longitude: 34.898 }, reviews: [] },
    { id: '74', name: 'Eilat Red Sea', city: 'Eilat', country: 'Israel', rating: 4.5, imageUrl: 'https://picsum.photos/id/1090/200/200', isFavorite: false, pictures: [], popularityScore: 8, location: { latitude: 29.549, longitude: 34.954 }, reviews: [] },
    { id: '75', name: 'Tel Aviv Beachfront', city: 'Tel Aviv', country: 'Israel', rating: 4.6, imageUrl: 'https://picsum.photos/id/1095/200/200', isFavorite: false, pictures: [], popularityScore: 9, location: { latitude: 32.080, longitude: 34.770 }, reviews: [] },
];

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
    // Temporary, until the server is up and running ,we need to add the token part here.
    return "mockUserId123";
};

const getAuthToken = (): string | null => {
    // Temporary, until the server is up and running ,we need to add the token part here.
    return null;
}

const sendLovedHotelsUpdateToServer = async (hotelId: string, action: "add" | "remove"): Promise<void> => {
    // Currently inactive, because this is for a real server 
    try {
        const userId = getAuthUserId();
        const token = getAuthToken();
        const headers: HeadersInit = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const response = await fetch(`${API_URL}users/updateLovedHotels/${userId}`, {
            method: 'PUT',
            headers: headers,
            body: JSON.stringify({ hotelId: hotelId, action: action })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.warn(`Server error ${action}ing favorite (Hotel ID: ${hotelId}):`, errorData.message || `Status: ${response.status}`);
        } else {
            console.log(`Successfully ${action}ed hotel ${hotelId} on server.`);
        }
    } catch (error: any) {
        console.warn(`Failed to send ${action} favorite update to server for hotel ${hotelId}:`, error.message || error);
    }
};

/*
const getHotelsFromServer = async (page: number = 1, limit: number = 10): Promise<Hotel[]> => {
    // Currently inactive, because this is for a real server
    const token = getAuthToken();
    const headers: HeadersInit = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${API_URL}/hotels?page=${page}&limit=${limit}`, { headers });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.hotels;
};

const getFavoriteHotelsFromServer = async (): Promise<Hotel[]> => {
    // Currently inactive, because this is for a real server 
    const userId = getAuthUserId();
    const token = getAuthToken();
    const headers: HeadersInit = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${API_URL}/users/${userId}/favorites/full-data`, { headers });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Server error fetching full favorite hotels: ${response.status}`);
    }
    const data = await response.json();
    return data.favoriteHotels || [];
};
*/

export const getLovedHotelIds = async (): Promise<string[]> => {
    return getLovedHotelIdsLocal();
};

export const toggleLovedHotel = async (
    hotelId: string,
    isCurrentlyLoved: boolean,
    currentLovedHotels: string[]
): Promise<string[]> => {
    try {
        const updatedLovedHotels = isCurrentlyLoved
            ? currentLovedHotels.filter((id) => id !== hotelId)
            : [...currentLovedHotels, hotelId];

        await AsyncStorage.setItem('lovedHotels', JSON.stringify(updatedLovedHotels));

        // Currently inactive, because this is for a real server 
        // sendLovedHotelsUpdateToServer(hotelId, isCurrentlyLoved ? 'remove' : 'add');

        return updatedLovedHotels;
    } catch (error) {
        console.error('Failed to toggle loved hotel:', error);
        throw new Error('Failed to update loved hotels. Please try again.');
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
        await new Promise(resolve => setTimeout(resolve, 100)); // Temporary, until the server is up and running
        const foundHotel = TEMP_HOTELS.find(hotel => hotel.id === hotelId); // Temporary, until the server is up and running
        if (foundHotel) {
            const lovedIds = await getLovedHotelIdsLocal();
            return { ...foundHotel, isFavorite: lovedIds.includes(hotelId) };
        } else {
            throw new Error(`Hotel with ID ${hotelId} not found.`);
        }
        // Currently inactive, because this is for a real server
        // return await getHotelByIdFromServer(hotelId, lovedIds);
    } catch (error: any) {
        console.error("Error in getHotelById:", error);
        throw error;
    }
};

export const getAllHotels = async (page: number = 1, limit: number = 10): Promise<Hotel[]> => {
    try {
        await new Promise(resolve => setTimeout(resolve, 500)); // Temporary, until the server is up and running 
        const startIndex = (page - 1) * limit; // Temporary, until the server is up and running 
        const endIndex = startIndex + limit; // Temporary, until the server is up and running 
        const hotelsForPage = TEMP_HOTELS.slice(startIndex, endIndex); // Temporary, until the server is up and running 

        const lovedIds = await getLovedHotelIdsLocal();
        return hotelsForPage.map(hotel => ({
            ...hotel,
            isFavorite: lovedIds.includes(hotel.id)
        }));
        // Currently inactive, because this is for a real server 
        // const hotels = await getHotelsFromServer(page, limit);
        // const lovedIds = await getLovedHotelIdsLocal();
        // return hotels.map(hotel => ({ ...hotel, isFavorite: lovedIds.includes(hotel.id) }));
    } catch (error: any) {
        console.error("Error in getAllHotels:", error);
        throw error;
    }
};

export const getFavoriteHotels = async (): Promise<Hotel[]> => {
    try {
        await new Promise(resolve => setTimeout(resolve, 500)); // Temporary, until the server is up and running 

        const lovedHotelIds = await getLovedHotelIdsLocal();
        if (lovedHotelIds.length === 0) {
            return [];
        }
        const favoriteHotels = TEMP_HOTELS.filter(hotel => lovedHotelIds.includes(hotel.id)); // Temporary, until the server is up and running 

        return favoriteHotels.map(hotel => ({ ...hotel, isFavorite: true }));
        // Currently inactive, because this is for a real server 
        // return await getFavoriteHotelsFromServer();
    } catch (error: any) {
        console.error("Error in getFavoriteHotels:", error);
        throw error;
    }
};