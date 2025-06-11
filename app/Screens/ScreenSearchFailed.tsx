import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Pressable } from 'react-native';
import { useWindowDimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome } from '@expo/vector-icons';
import { Hotel } from '../../types/Hotel';
import Loader from '@/components/Loader';
import PreviousHotelItem from '../../components/PreviousHotelItem';
import { useRouter } from 'expo-router';
import Ionicons from 'react-native-vector-icons/Ionicons';

const MAX_DISPLAY_HOTELS = 10;

const ScreenSearchFailed: React.FC = ({ }) => {
    const [previousSearchesHotels, setPreviousSearchesHotels] = useState<Hotel[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showPreviousSearches, setShowPreviousSearches] = useState(true);
    const { width } = useWindowDimensions();
    const router = useRouter();
    const itemWidth = (width - 60) / 2;

    useEffect(() => {
        const fetchPreviousSearches = async () => {
            setIsLoading(true);
            try {
                const storedHotelsJSON = await AsyncStorage.getItem("recentlyViewedHotels");
                if (storedHotelsJSON) {
                    const allHotels: Hotel[] = JSON.parse(storedHotelsJSON);
                    const hotelsToDisplay = allHotels.slice(0, 10);
                    if (hotelsToDisplay.length > 0) {
                        setPreviousSearchesHotels(hotelsToDisplay);
                    }
                }
            } catch (error) {
                console.error('Failed to fetch hotels from storage:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPreviousSearches();
    }, []);

    const handleHotelPress = (hotel: Hotel) => {
        router.push({
            pathname: '/reviews/[hotelId]',
            params: {
                hotelId: hotel.id,
                hotelData: JSON.stringify(hotel)
            }
        });
    };

    if (isLoading) {
        return (
            <View style={styles.container}>
                <Loader />
            </View>
        );
    }

    return (



        <View style={styles.container}>
            <Pressable onPress={() => router.back()} style={{ padding: 6 }}>
                <Ionicons name="arrow-back" size={26} color="#333" />
            </Pressable>
            <Text style={styles.notFoundMessage}>
                {"No Hotels Found for your search"}
            </Text>

            {previousSearchesHotels.length > 0 && (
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
                                onPress={() => handleHotelPress(item)}
                            />
                        )}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.previousSearchesList}
                    />
                </View>
            )}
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
        fontSize: 18,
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
        fontSize: 10,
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
