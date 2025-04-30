import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

import HotelItem from './HotelItem';
import { Hotel } from '@/types/Hotel';

interface HotelListScreenProps {
    cityName: string;
}

type RootStackParamList = {
    HotelListScreen: { cityName: string };
    HotelDetailsScreen: { hotelId: string };
};
const hotelsData: Hotel[] = [
    { id: 'prev1', name: 'Central Boutique Hotel', city: 'Tel Aviv', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnRI_NRcWgdF8NgTMZXs-LL3ZWXEXW3NcnQL-h2RIx8ynnVfeKUeP-lefag2XvwiWeUUE&usqp=CAU', rating: 4.5, isFavorite: false },
    { id: 'prev2', name: 'Luxury View Suites', city: 'Jerusalem', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Jxa9mTIFh3HmT7J23VSStNPpodCXwgQCfI9nJsNKdEFVt7A5FHEUAS-BvOhSkDw3ua0S&s', rating: 4.8, isFavorite: false },
    { id: 'prev3', name: 'Cozy Beach Resort', city: 'Eilat', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnRI_NRcWgdF8NgTMZXs-LL3ZWXEXW3NcnQL-h2RIx8ynnVfeKUeP-lefag2XvwiWeUUE&usqp=CAU', rating: 4.0, isFavorite: false },
    { id: 'prev4', name: 'Another Hotel', city: 'Haifa', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Jxa9mTIFh3HmT7J23VSStNPpodCXwgQCfI9nJsNKdEFVt7A5FHEUAS-BvOhSkDw3ua0S&s', rating: 3.9, isFavorite: false },
    { id: 'prev5', name: 'Yet Another Place', city: 'Tel Aviv', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnRI_NRcWgdF8NgTMZXs-LL3ZWXEXW3NcnQL-h2RIx8ynnVfeKUeP-lefag2XvwiWeUUE&usqp=CAU', rating: 4.1, isFavorite: false },
];

const HotelListScreen: React.FC<{ route: any }> = ({ route }) => {
    const { cityName } = route.params;
    const [hotels, setHotels] = useState<Hotel[]>(hotelsData);
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();


    const filteredHotels = useMemo(
        () => hotels.filter((hotel) => hotel.city.toLowerCase() === cityName.toLowerCase()),
        [hotels, cityName]
    );

    const handleFavoriteChange = (hotelId: string, newIsFavorite: boolean) => {
        setHotels((prev) =>
            prev.map((hotel) =>
                hotel.id === hotelId ? { ...hotel, isFavorite: newIsFavorite } : hotel
            )
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={filteredHotels}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <HotelItem
                        hotel={item}
                        onFavoriteChange={handleFavoriteChange}
                        onPress={() =>
                            navigation.navigate('HotelDetailsScreen', { hotelId: item.id })
                        }
                    />
                )}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
        padding: 16,
    },
    listContent: {
        paddingBottom: 20,
    },
});

export default HotelListScreen;
