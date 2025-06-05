import React, { useEffect, useState, useRef } from 'react';
import { View, FlatList, Text, StyleSheet, ActivityIndicator,Pressable } from 'react-native'; 
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '@/components/Loader';
import HotelItem from '@/components/HotelItem';
import { useRouter } from 'expo-router';
import { Hotel } from '../../types/Hotel';
import ErrorScreen from './ErrorScreen';
import { getAllHotels, getFavoriteHotels } from '@/api/hotelService';
import { Ionicons } from '@expo/vector-icons';
interface HotelListScreenProps {
    city?: string;
    country?: string;
    hotels?: Hotel[]; 
    lovedHotels?: string[]; 
    setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>; 
    type?: 'all' | 'favorites'; 
}

const HotelListScreen: React.FC<HotelListScreenProps> = ({ 
    city, 
    country, 
    hotels: propHotels, 
    lovedHotels, 
    setLovedHotels,
    type 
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

    const onEndReachedCalledDuringMomentum = useRef<boolean>(true);


    const loadHotels = async (pageToLoad: number = 1, append: boolean = false) => {
        if (isFetchingMore && append) return;
        if (!hasMoreHotels && append) return;

        append ? setIsFetchingMore(true) : setLoading(true);
        setError(null);
        setNoResultsMessage('');

        try {
            let fetchedHotels: Hotel[] = [];
            if(type){
            if (type === 'all') {
                fetchedHotels = await getAllHotels(pageToLoad, hotelsPerPage);
            } else if (type === 'favorites') {
                fetchedHotels = await getFavoriteHotels();
                setHasMoreHotels(false); 
            } else {
                return;
            }
        }
            if (fetchedHotels.length === 0 && pageToLoad === 1) {
                setNoResultsMessage(type === 'favorites' ? 'No favorite hotels found. Add some to your favorites!' : 'No hotels found.');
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
    };

    useEffect(() => {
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
        } else if (type === 'all' || type === 'favorites') {
            loadHotels(1, false);
        } else {
            setError('No display mode selected and no hotels provided.');
            setLoading(false);
            setHasMoreHotels(false);
        }
    }, [propHotels, type]); 


    const handleFavoriteChange = async (hotelId: string, isCurrentlyFavorite: boolean) => {
        if (!setLovedHotels || !lovedHotels) {
            console.warn('setLovedHotels or lovedHotels not provided. Cannot update favorites.');
            setError('Cannot update favorites: required props are missing.');
            return;
        }

        const updatedLovedHotels = isCurrentlyFavorite
            ? lovedHotels.filter((id) => id !== hotelId)
            : [...lovedHotels, hotelId];
        
        try {
            await AsyncStorage.setItem('lovedHotels', JSON.stringify(updatedLovedHotels));
            setLovedHotels(updatedLovedHotels);
            console.log("Updated lovedHotels in AsyncStorage:", updatedLovedHotels);

            if (type === 'favorites') {
                const currentHotelsInView = hotels.filter(hotel => updatedLovedHotels.includes(hotel.id));
                setHotels(currentHotelsInView);
                if (currentHotelsInView.length === 0) {
                    setNoResultsMessage('No favorite hotels found. Add some to your favorites!');
                } else {
                    setNoResultsMessage('');
                }
            }

        } catch (e) {
            console.error('Failed to update loved hotels in AsyncStorage', e);
            setError('Failed to save your favorite selection. Please try again.');
        }
    };

    const handleHotelPress = (hotelId: string) => {
        router.push(`/reviews/${hotelId}`);
    };

    const handleLoadMore = () => {
        if (type === 'all' && hasMoreHotels && !isFetchingMore) {
            loadHotels(currentPage + 1, true);
        }
    };

    const renderFooter = () => {
        if (!isFetchingMore || type !== 'all') return null;
        return (
            <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color="#0000ff" />
                <Text>Loading more hotels...</Text>
            </View>
        );
    };

    const getIsHotelFavorite = (hotelId: string) => {
        return lovedHotels ? lovedHotels.includes(hotelId) : false;
    };


    if (loading) {
        return <Loader />;
    }

    return (
        <View style={styles.container}>
            <Pressable onPress={() => router.back()} style={{ marginBottom: 16 }}>
             <Ionicons name="arrow-back" size={24} color="gray" />
            </Pressable>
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
                                    onPress={() => handleHotelPress(item.id)}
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