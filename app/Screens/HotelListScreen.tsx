// -------------------------------------------------------------
// HotelListScreen (app/Screens/HotelListScreen.tsx)
// -------------------------------------------------------------
// A screen that displays a list of hotels, either from a search query or the user's favorites.
//
// Responsibilities:
// - Fetches and displays hotels based on the `type` prop ('all' or 'favorites').
// - Supports infinite scrolling (pagination) for 'all' hotels.
// - Handles loading, error, and empty-result states.
// - Navigates to a hotel's detail screen when an item is pressed.
//
// Key Dependencies:
// - React Native, expo-router, i18next, and internal components (HotelItem, Loader).
// - Context: useLovedHotels
// - Services: getAllHotels, getFavoriteHotels
//
// Props:
// - `hotels` (optional): A pre-populated array of hotels to display.
// - `type` (optional): The type of list to display, 'all' (default) or 'favorites'.
// -------------------------------------------------------------

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import Loader from '@/components/Loader';
import HotelItem from '@/components/HotelItem';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Hotel } from '../../types/Hotel';
import ErrorScreen from './ErrorScreen';
import { getAllHotels, getFavoriteHotels } from '@/api/hotelService';
import { useLovedHotels } from '@/hooks/LovedHotelsContext';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

interface HotelListScreenProps {
    hotels?: Hotel[];
    type?: 'all' | 'favorites';
}

const HotelListScreen: React.FC<HotelListScreenProps> = ({
    hotels: propHotels,
    type: propType
}) => {
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [noResultsMessage, setNoResultsMessage] = useState<string>('');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [hasMoreHotels, setHasMoreHotels] = useState<boolean>(true);
    const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
    const hotelsPerPage = 10;
    const { lovedHotels } = useLovedHotels();
    const { t } = useTranslation();
    const defaultCity = "Jerusalem"; // Default city to search if no query is provided

    const onEndReachedCalledDuringMomentum = useRef<boolean>(true);


    const { query, type: paramType, search } = useLocalSearchParams<{ query?: string; type?: 'all' | 'favorites', search?: string }>();

    const effectiveType = propType || paramType || 'all';


    const isComponentMode = !paramType;
    const finalSearchQuery = search || defaultCity;
    const showBackButton = !!search;


    /**
     * Loads hotels from the API based on type, pagination, and search query.
     * @param {number} pageToLoad - The page number to fetch.
     * @param {boolean} append - If true, appends results to the existing list.
     * @param {string} searchQueryParam - The search query (city).
     */
    const loadHotels = useCallback(async (pageToLoad: number = 1, append: boolean = false, searchQueryParam?: string) => {
        append ? setIsFetchingMore(true) : setLoading(true);
        setError(null);
        setNoResultsMessage('');


        try {
            let fetchedHotels: Hotel[] = [];

            if (effectiveType === 'all') {
                fetchedHotels = await getAllHotels(pageToLoad, hotelsPerPage, finalSearchQuery);
            } else if (effectiveType === 'favorites') {
                fetchedHotels = await getFavoriteHotels();
                setHasMoreHotels(false);
            } else {
                setError('No display mode selected and no hotels provided.');
                setLoading(false);
                return;
            }


            if (fetchedHotels.length === 0 && pageToLoad === 1) {
                setNoResultsMessage(effectiveType === 'favorites'
                    ? 'No favorite hotels found. Add some to your favorites!'
                    : 'No hotels found.');
            } else if (fetchedHotels.length === 0 && pageToLoad > 1) {
                setHasMoreHotels(false);
            }

            setHotels(prevHotels => (append ? [...prevHotels, ...fetchedHotels] : fetchedHotels));
            setHasMoreHotels(fetchedHotels.length === hotelsPerPage);

            if (append) {
                setCurrentPage(pageToLoad);
            }

        } catch (err: any) {
            console.error('Failed to load hotels:', err);
            setError(`Failed to load hotels. Please try again. Error: ${err.message || 'Unknown error'}`);
            setHasMoreHotels(false);
        } finally {
            append ? setIsFetchingMore(false) : setLoading(false);
        }
    }, [effectiveType]);

    useEffect(() => {
        const init = async () => {
            setHotels([]);
            setCurrentPage(1);
            setHasMoreHotels(true);
            setError(null);
            setNoResultsMessage('');
            setIsFetchingMore(false);

            if (propHotels && propHotels.length > 0) {
                setHotels(propHotels);
                setLoading(false);
                setHasMoreHotels(false);
            } else {
                await loadHotels(1, false, query);
            }
        };

        init();
    }, [effectiveType, query, propHotels, loadHotels]);



    /**
     * Navigates to the hotel detail screen.
     * @param {Hotel} hotel - The hotel object to navigate to.
     */
    const handleHotelPress = (hotel: Hotel) => {
        router.push({
            pathname: "/reviews/[hotelId]",
            params: {
                hotelId: hotel.id,
                hotelData: JSON.stringify(hotel)
            }
        });
    };

    /**
     * Loads the next page of hotels for infinite scroll.
     */
    const handleLoadMore = () => {
        if (effectiveType === 'all' && hasMoreHotels && !isFetchingMore) {
            loadHotels(currentPage + 1, true, query);
        }
    };

    /**
     * Renders a loading indicator at the bottom of the list while fetching more data.
     */
    const renderFooter = () => {
        if (!isFetchingMore || effectiveType !== 'all') return null;
        return (
            <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color="#0000ff" />
                <Text>Loading more hotels...</Text>
            </View>
        );
    };


    if (loading) {
        return <Loader />;
    }

    return (
        <View style={styles.container}>

            <View>
                {showBackButton && (
                    <Pressable onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={26} color="#333" />
                    </Pressable>
                )}

                <View style={styles.headerContainer}>
                    <Text style={[styles.headerText, !showBackButton && styles.leftAlignText]}>
                        {finalSearchQuery} {t("hotels")}
                    </Text>
                </View>
            </View>
            {error ? (
                <ErrorScreen description={error} isError={true} />

            ) : (
                <>
                    {hotels.length === 0 && noResultsMessage ? (
                        <View style={styles.noResultsContainer}>
                            <Text style={styles.noResultsText}>{noResultsMessage}</Text>
                        </View>
                    ) : (
                        <FlatList
                            data={hotels}
                            keyExtractor={item => item.id}
                            renderItem={({ item }) => (
                                <HotelItem
                                    hotel={item}
                                    isLoved={lovedHotels.includes(item.id)}
                                    onPress={() => handleHotelPress(item)}
                                />
                            )}
                            onEndReached={handleLoadMore}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={renderFooter}
                            onMomentumScrollBegin={() => (onEndReachedCalledDuringMomentum.current = false)}
                            onMomentumScrollEnd={() => (onEndReachedCalledDuringMomentum.current = true)}
                        />
                    )}
                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 20,
    },
    centerHeaderText: {
        textAlign: 'center',
    },

    backButton: {
        padding: 5,
        alignSelf: 'flex-start',
        marginLeft: 5,
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    leftAlignText: {
        textAlign: 'left',
    },
    headerContainer: {
        paddingHorizontal: 10,
        marginBottom: 10
    },

    noResultsContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    noResultsText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        color: 'gray',
    },
    footerLoader: {
        paddingVertical: 20,
        borderTopWidth: 1,
        borderColor: '#CED0CE',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 10,
    },
});

export default HotelListScreen;