// -------------------------------------------------------------
// ScreenSearchFailed (app/Screens/ScreenSearchFailed.tsx)
// -------------------------------------------------------------
// A screen for handling an empty or failed search result.
//
// Responsibilities:
// - Displays a "No hotels found" message.
// - Provides a way to navigate back to the main feed.
// - Suggests alternative hotels by displaying a list of the user's recently viewed items.
// - Allows the user to toggle the visibility of the recently viewed list.
//
// Key Dependencies:
// - React Native, expo-router, AsyncStorage, and internal components (Loader, PreviousHotelItem).
//
// Main State:
// - `previousSearchesHotels`: An array of hotels from the viewing history.
// - `isLoading`: Tracks the loading state from AsyncStorage.
// - `showPreviousSearches`: Toggles the visibility of the recent searches list.
//
// Core Logic:
// - On mount, it loads the `recentlyViewedHotels` from AsyncStorage.
// - Displays a loader while fetching data.
// - Renders a horizontal list of recently viewed hotels that can be selected.
// - The visibility of this list can be toggled by the user.
// -------------------------------------------------------------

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


const ScreenSearchFailed: React.FC = ({ }) => {
    const [previousSearchesHotels, setPreviousSearchesHotels] = useState<Hotel[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showPreviousSearches, setShowPreviousSearches] = useState(true);
    const { width } = useWindowDimensions();
    const router = useRouter();
    const itemWidth = (width - 60) / 2;

    /**
     * Fetches recently viewed hotels from AsyncStorage on component mount.
     */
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

    /**
     * Navigates to the detail screen for the selected hotel.
     * @param {Hotel} hotel - The hotel object to navigate to.
     */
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
            <Pressable onPress={() => router.push("../Screens/UserFeed")} style={{ padding: 6 }}>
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
        paddingLeft:0,
        paddingRight:0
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
});

export default ScreenSearchFailed;