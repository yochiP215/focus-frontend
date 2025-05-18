import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '@/components/Loader';
import HotelItem from '@/components/HotelItem';
import { useRouter } from 'expo-router';
import { Hotel } from '../../types/Hotel';
import ErrorScreen from './ErrorScreen';
import { Feather } from '@expo/vector-icons';
import { Review } from '../../types/Review';
interface HotelListScreenProps {
    city?: string;
    country?: string;
    hotels?: Hotel[];
    lovedHotels: string[];
    setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
}

const HotelListScreen: React.FC<HotelListScreenProps> = ({ city, country, hotels: propHotels, lovedHotels, setLovedHotels }) => {
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);

    const fetchHotels = async () => {
        setLoading(true);
        setError(null);
        // -------------------------------
        //  Temporary static hotels
        const TEMP_HOTELS: Hotel[] = [
            {
                id: '56',
                name: 'Sea View Hotel',
                city: 'Tel Aviv',
                country: 'Israel',
                rating: 4.5,
                imageUrl: 'https://example.1',
                isFavorite: false,
                pictures: [],
                averageRating: 9,
                popularityScore: 8,
                location: {
                    latitude: 1.2,
                    longitude: 1.5,
                },
                // reviews: [],
            },
            {
                id: '57',
                name: 'Desert Inn',
                city: 'Eilat',
                country: 'Israel',
                rating: 3.8,
                imageUrl: 'https://example.2',
                isFavorite: false,
                pictures: [],
                averageRating: 9,
                popularityScore: 8,
                location: {
                    latitude: 1.2,
                    longitude: 1.5,
                },
                // reviews: []
            },
            {
                id: '58',
                name: 'City Center Hotel',
                city: 'Jerusalem',
                country: 'Israel',
                rating: 4.2,
                imageUrl: 'https://example.3',
                isFavorite: false,
                pictures: [],
                averageRating: 9,
                popularityScore: 8,
                location: {
                    latitude: 1.2,
                    longitude: 1.5,
                },
                // reviews:[]
            },
            {
                id: '59',
                name: 'City Center Hotel',
                city: 'Jerusalem',
                country: 'Israel',
                rating: 4.2,
                imageUrl: 'https://example.3',
                isFavorite: false,
                pictures: [],
                averageRating: 9,
                popularityScore: 8,
                location: {
                    latitude: 1.2,
                    longitude: 1.5,
                },
                // reviews:[]
            },
            {
                id: '60',
                name: 'City Center Hotel',
                city: 'Jerusalem',
                country: 'Israel',
                rating: 4.2,
                imageUrl: 'https://example.3',
                isFavorite: false,
                pictures: [],
                averageRating: 9,
                popularityScore: 8,
                location: {
                    latitude: 1.2,
                    longitude: 1.5,
                },
                // reviews:[]
            },
        ];
        setHotels(TEMP_HOTELS);
        if (TEMP_HOTELS.length === 0) {
            setError('No hotels found for the selected city and country.');
        }
        // -------------------------------
        //  Future API call
        /*
        try {
            const response = await fetch(`/hotels?city=${city}&country=${country}`);
            if (!response.ok) {
                throw new Error('Failed to fetch hotels');
            }

            const data = await response.json();
            setHotels(data.hotels);
        } catch (error) {
            console.error('Server error:', error);
             setError('Failed to fetch hotels. Please try again.');
        }
        finally {
            setLoading(false);
        }
        */

        setLoading(false);

    };

    useEffect(() => {
        if (propHotels && propHotels.length > 0) {
            setHotels(propHotels);
        } else {
            fetchHotels();
        }
    }, [propHotels, city, country]);

    const handleFavoriteChange = async (hotelId: string, isFavorite: boolean) => {
        // setHotels(prevHotels =>
        //     prevHotels.map(h =>
        //         h.id === hotelId ? { ...h, isFavorite } : h
        //     )


        // );
        const updatedLovedHotels = isFavorite
            ? lovedHotels.filter((id) => id !== hotelId)
            : [...lovedHotels, hotelId];
        // try {
        //   if (userId) {
        //     // משתמש מחובר – עדכון בשרת
        //     await toggleLoveHotel(userId, hotel.id, isLoved ? 'remove' : 'add');
        //   } else {
        await AsyncStorage.setItem('lovedHotels', JSON.stringify(updatedLovedHotels));
        //   }
        // } catch (error) {
        //   console.error('Failed to toggle loved hotel:', error);
        // }
        setLovedHotels(updatedLovedHotels);
        console.log("lovedHotels", updatedLovedHotels);
        // Future submission to server (currently only simulated in console)
        /*
        fetch(`/api/users/updateLovedHotels/USER_ID/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                hotelId,
                action: isFavorite ? 'add' : 'delete',
            }),
        });
        */
    };

    const handleHotelPress = (hotelId: string) => {
        router.push(`/reviews/${hotelId}`);
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <View >
            {error ? (
                <ErrorScreen  description={error} />
            ) : (
                <FlatList
                    data={hotels}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <HotelItem
                            hotel={item}
                            onFavoriteChange={handleFavoriteChange}
                            onPress={() => handleHotelPress(item.id)}
                        />
                    )}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({

    noResults: {
        textAlign: 'center',
        marginTop: 20,
        color: 'gray',
    },
});

export default HotelListScreen;

