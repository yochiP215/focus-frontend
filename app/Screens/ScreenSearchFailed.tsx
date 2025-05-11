import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useWindowDimensions } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Hotel } from '../../types/Hotel';
import PreviousHotelItem from '../../components/PreviousHotelItem';
import { useRouter } from 'expo-router';

interface ScreenSearchFailedProps {
    route: { params?: { lastSearchTerm?: string } };
}

const ScreenSearchFailed: React.FC<ScreenSearchFailedProps> = ({ route }) => {
    const { lastSearchTerm } = route.params || {};
    const [previousSearchesHotels, setPreviousSearchesHotels] = useState<Hotel[]>([]);
    const [hasSearchHistory, setHasSearchHistory] = useState(false);
    const [showPreviousSearches, setShowPreviousSearches] = useState(false);
    const { width } = useWindowDimensions();
    const router = useRouter();
    const itemWidth = (width - 60) / 2;

    useEffect(() => {
        const fetchPreviousSearches = async () => {
            const searchTerm = lastSearchTerm || 'all';
            console.log(`(Simulation) Checking for previous search hotels (including: ${searchTerm})`);

            setTimeout(() => {
                setHasSearchHistory(true);
                const mockPreviousHotels: Hotel[] = [
                    {
                        id: '1',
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
                        }
                    },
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
                    }, {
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
                    }
                ];
                setPreviousSearchesHotels(mockPreviousHotels);
            }, 500);
        };

        fetchPreviousSearches();
    }, [lastSearchTerm]);

    const handleFavoriteToggle = (hotelId: string, newIsFavorite: boolean) => {
        setPreviousSearchesHotels((prev) =>
            prev.map((hotel) =>
                hotel.id === hotelId ? { ...hotel, isFavorite: newIsFavorite } : hotel
            )
        );
        const action = newIsFavorite ? 'add' : 'delete';
        console.log(`(simulation) Send to server: /api/users/updatLovedHotels/USER_ID/`);
        console.log(`(simulation) Body of the request: { hotelId: ${hotelId}, action: ${action} }`);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.notFoundMessage}>
                {lastSearchTerm ? `No Hotels Found for "${lastSearchTerm}"` : 'No Hotels Found'}
            </Text>

            {hasSearchHistory && (
                <TouchableOpacity
                    style={styles.recentSearchesHeader}
                    onPress={() => setShowPreviousSearches(!showPreviousSearches)}
                >
                    <Text style={styles.recentSearchesTitle}>
                        Looking for something else? Try your recent searches
                    </Text>
                    <FontAwesome
                        name={showPreviousSearches ? 'chevron-up' : 'chevron-down'}
                        size={16}
                        color="#777"
                        style={{ marginLeft: 5 }}
                    />
                </TouchableOpacity>
            )}

            {showPreviousSearches && previousSearchesHotels.length > 0 && (
                <View style={styles.previousSearchesContainer}>
                    <FlatList
                        data={previousSearchesHotels}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <PreviousHotelItem
                                item={item}
                                width={itemWidth}
                                onToggleFavorite={handleFavoriteToggle}
                                onPress={() => router.push(`/reviews/${item.id}`)}
                            />
                        )}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.previousSearchesList}
                    />
                </View>
            )}

            <TouchableOpacity style={styles.goBackButton} onPress={() =>
                router.push('/Screens/HotelListScreen')
            }>
                <Text style={styles.goBackText}>Back to Home</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
    },
    notFoundMessage: {
        fontSize: 24,
        fontWeight: '600',
        color: '#1a1a1a',
        marginBottom: 20,
        textAlign: 'center',
    },
    recentSearchesHeader: {
        flexDirection: 'row',
        alignSelf: 'center',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10,
    },
    recentSearchesTitle: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
    },
    previousSearchesContainer: {
        marginTop: 10,
        width: '100%',
    },
    previousSearchesList: {
        paddingHorizontal: 10,
        paddingBottom: 20,
    },
    goBackButton: {
        alignSelf: 'center',
        marginTop: 30,
        borderWidth: 1,
        borderColor: '#d0d0d0',
        backgroundColor: '#ffffff',
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 1,
    },
    goBackText: {
        color: '#1a1a1a',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default ScreenSearchFailed;