import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet, ActivityIndicator, Alert, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '@/components/Loader';
import HotelItem from '@/components/HotelItem';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Hotel } from '../../types/Hotel';
import ErrorScreen from './ErrorScreen';
import { getAllHotels, getFavoriteHotels, toggleLovedHotel, getLovedHotelIds } from '@/api/hotelService';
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

    const onEndReachedCalledDuringMomentum = useRef<boolean>(true);

    const { query, type: paramType,search } = useLocalSearchParams<{ query?: string; type?: 'all' | 'favorites',search?:string }>();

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
            {effectiveType===paramType && (
                <View>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={26} color="#333" />
            </Pressable>
            <Text style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 }}>
                {search} {t("hotels")}
            </Text>
        </View>
            )
            
            }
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
    },
    backButton: {
        padding: 5,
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