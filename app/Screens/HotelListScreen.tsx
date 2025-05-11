import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';

import Loader from '@/components/Loader';
import HotelItem from '@/components/HotelItem';
import { useRouter } from 'expo-router';
import  { Hotel } from '../../types/Hotel';

interface HotelListScreenProps {
    city?: string;
    country?: string;
    hotels?: Hotel[];
}

const HotelListScreen: React.FC<HotelListScreenProps> = ({ city, country, hotels: propHotels }) => {
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const fetchHotels = async () => {
        setLoading(true);

        

        // -------------------------------
        //  Temporary static hotels
        const TEMP_HOTELS: Hotel[] = [
            {
                id: '1',
                name: 'Sea View Hotel',
                city: 'Tel Aviv',
                country: 'Israel',
                rating: 4.5,
                imageUrl: 'https://example.1',
                isFavorite: false,
                pictures:[],
                averageRating: 9,
                popularityScore: 8,
                location: {
                  latitude: 1.2,
                  longitude: 1.5,
                }
            },  
            {
                id: '2',
                name: 'Desert Inn',
                city: 'Eilat',
                country: 'Israel',
                rating: 3.8,
                imageUrl: 'https://example.2',
                isFavorite: true,
                pictures:[],
                averageRating: 9,
                popularityScore: 8,
                location: {
                  latitude: 1.2,
                  longitude: 1.5,
                }
            },
            {
                id: '3',
                name: 'City Center Hotel',
                city: 'Jerusalem',
                country: 'Israel',
                rating: 4.2,
                imageUrl: 'https://example.3',
                isFavorite: false,
                pictures:[],
                averageRating: 9,
                popularityScore: 8,
                location: {
                  latitude: 1.2,
                  longitude: 1.5,
                }
            },
        ];
        setHotels(TEMP_HOTELS);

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

    const handleFavoriteChange = (hotelId: string, isFavorite: boolean) => {
        setHotels(prevHotels =>
            prevHotels.map(h =>
                h.id === hotelId ? { ...h, isFavorite } : h
            )
        );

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
        <View style={styles.container}>
            {hotels.length === 0 ? (
                <Text style={styles.noResults}>Looking for hotels...</Text>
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
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#F2F2F2',
    },
    noResults: {
        textAlign: 'center',
        marginTop: 20,
        color: 'gray',
    },
});

export default HotelListScreen;

