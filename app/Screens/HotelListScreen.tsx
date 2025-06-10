import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '@/components/Loader';
import HotelItem from '@/components/HotelItem';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Hotel } from '../../types/Hotel';
import ErrorScreen from './ErrorScreen';
import { getAllHotels, getFavoriteHotels, toggleLovedHotel, getLovedHotelIds } from '@/api/hotelService';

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
    const [lovedHotels, setLovedHotels] = useState<string[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [hasMoreHotels, setHasMoreHotels] = useState<boolean>(true);
    const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
    const hotelsPerPage = 10;

    const onEndReachedCalledDuringMomentum = useRef<boolean>(true);

    const { query, type: paramType } = useLocalSearchParams<{ query?: string; type?: 'all' | 'favorites' }>();

    const effectiveType = propType || paramType || 'all';

    const loadHotels = useCallback(async (pageToLoad: number = 1, append: boolean = false, searchQueryParam?: string) => {
        append ? setIsFetchingMore(true) : setLoading(true);
        setError(null);
        setNoResultsMessage('');

        try {
            let fetchedHotels: Hotel[] = [];

            if (searchQueryParam) {
                fetchedHotels = await getAllHotels(pageToLoad, hotelsPerPage, searchQueryParam);
            } else if (effectiveType === 'all') {
                fetchedHotels = await getAllHotels(pageToLoad, hotelsPerPage, "jerusalem");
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

    useEffect(() => {
        const loadLovedHotelsFromStorage = async () => {
            try {
                const ids = await getLovedHotelIds();
                setLovedHotels(ids);
            } catch (err) {
                console.error("Failed to load loved hotels from storage:", err);
            }
        };
        loadLovedHotelsFromStorage();
    }, []);

    const handleFavoriteChange = useCallback(async (hotelId: string, isCurrentlyFavorite: boolean) => {
        const prevLovedHotels = [...lovedHotels];
        setError(null);

        const optimisticUpdatedLovedHotels = isCurrentlyFavorite
            ? lovedHotels.filter((id) => id !== hotelId)
            : [...lovedHotels, hotelId];
        setLovedHotels(optimisticUpdatedLovedHotels);

        try {
            const finalLovedHotels = await toggleLovedHotel(
                hotelId,
                isCurrentlyFavorite,
                prevLovedHotels
            );

            setLovedHotels(finalLovedHotels);

            if (effectiveType === 'favorites') {
                loadHotels(1, false);
            }

        } catch (e: any) {
            setLovedHotels(prevLovedHotels);

            let errorMessage = "Failed to update favorite status. Please try again.";
            if (e.message === "USER_NOT_AUTHENTICATED") {
                errorMessage = "You must be logged in to save favorite hotels to your account. Your change was saved locally.";
            } else if (e.message) {
                errorMessage = e.message;
            }
            setError(errorMessage);
            Alert.alert("Error", errorMessage);
        }
    }, [lovedHotels, effectiveType, loadHotels]);

    const handleHotelPress = (hotel: Hotel) => {
        router.push({
            pathname: "/reviews/[hotelId]",
            params: {
                hotelId: hotel.id,
                hotelData: JSON.stringify(hotel)
            }
        });
    };

    const handleLoadMore = () => {
        if (effectiveType === 'all' && hasMoreHotels && !isFetchingMore) {
            loadHotels(currentPage + 1, true, query);
        }
    };

    const renderFooter = () => {
        if (!isFetchingMore || effectiveType !== 'all') return null;
        return (
            <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color="#0000ff" />
                <Text>Loading more hotels...</Text>
            </View>
        );
    };

    const getIsHotelFavorite = (hotelId: string) => {
        return lovedHotels.includes(hotelId);
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <View style={styles.container}>
            {error ? (
                <ErrorScreen description={error} />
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
                                    hotel={{ ...item, isFavorite: getIsHotelFavorite(item.id) }}
                                    onFavoriteChange={handleFavoriteChange}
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