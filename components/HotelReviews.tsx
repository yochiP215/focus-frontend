import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Review } from '../types/Review';
import { useRouter } from 'expo-router';
import ErrorScreen from '@/app/Screens/ErrorScreen';
import Loader from './Loader';
import { useFonts, Roboto_400Regular } from "@expo-google-fonts/roboto";
import { Lora_400Regular } from "@expo-google-fonts/lora";
import { Merriweather_400Regular } from "@expo-google-fonts/merriweather";
import ReviewCard from './ReviewCard';
import { fetchReviewsByHotelId } from '@/services/reviewService';
import { useTranslation } from 'react-i18next';
import { User } from '../types/User';
import { getUser } from '../api/AuthService'

interface Props {
    hotelId: string;
    filterRating?: number | null;
}
const HotelReviews: React.FC<Props> = ({ filterRating, hotelId }) => {
    
    const { t } = useTranslation();
    const [fontsLoaded] = useFonts({
        Roboto_400Regular,
        Lora_400Regular,
        Merriweather_400Regular
    });

    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState<number>(0);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [usersMap, setUsersMap] = useState<Record<string, User>>({})
    const router = useRouter();
    const SeparatorComponent = () => <View style={styles.separator} />;


    // ----- Load Function -----
    const loadReviews = async (reset: boolean = false) => {
        // מניעת קריאות כפולות או מיותרות
        if (loading || (!hasMore && !reset)) {
            return;
        }
        setError(null); 
        try {
            setLoading(true);
            // קביעת העמוד הנוכחי לטעינה
            const currentPage = reset ? 1 : page;
            const LIMIT = filterRating ? 10 : 3;

            const response = await fetchReviewsByHotelId({
                hotelId: hotelId,
                rating: filterRating || undefined,
                limit: LIMIT,
                page: currentPage,
            });
            if (response.length <=LIMIT) {
            console.log("Less than limit reviews received, setting hasMore to false");
            
                setHasMore(false);
            }

            const newReviews: Review[] = reset ? response : [...reviews, ...response]
            setReviews(newReviews);
            setPage(currentPage + 1);
            if (response.length < LIMIT) {
                setHasMore(false);
            }

            const userdids = [...new Set(newReviews.map(review => review.userId))];
            const usermapres = await fetchUsersByIds(userdids);
            setUsersMap(prev => ({ ...prev, ...usermapres }));
            console.log("users", usermapres);
        } catch (err: any) {
            const message = err?.message || '';

            if (message.includes('No reviews found')) {
                setError('No matching reviews found.');
            } else {
                setError('Failed to load reviews.');
            }
        } finally {
            setLoading(false);
        }
    };
    const fetchUsersByIds = async (userIds: string[]) => {
        try {
            const usersMap: Record<string, any> = {};
            const promises = userIds.map(async (userId) => {
                console.log("id", userId);

                const userData = await getUser(userId);
                usersMap[userId] = userData;
            });

            await Promise.all(promises); // מחכים שכל הקריאות יסיימו
            return usersMap;
        } catch (error) {
            console.error('Error fetching multiple users:', error);
            throw error;
        }
    };
    useEffect(() => {
        // בכל פעם שהפילטר או המלון משתנים, נאפס את כל המצבים ונטען מחדש
        setReviews([]);
        setPage(1);
        setHasMore(true);
        loadReviews(true); // קריאה עם דגל איפוס
    }, [filterRating, hotelId]); // הוספתי hotelId כתלות
    if (!fontsLoaded) return null;
    console.log('loading:', loading, 'error:', error, 'reviews length:', reviews.length);
    if (error) return <ErrorScreen description={error} />;
    if (loading ) return <Loader />;
    return (
        error ? (
            <ErrorScreen description={error} />
        ) : (
            <View style={styles.container}>
                <FlatList
                    data={reviews}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ flexGrow: 1, paddingBottom: 16 }}
                    renderItem={({ item }) => {
                        return <ReviewCard review={item} setDisplayedReviews={setReviews} displayedReviews={reviews} user={usersMap[item.userId]} />;
                    }}
                    onEndReached={() => {
                        if (!loading && hasMore) {
                            loadReviews();
                        }
                    }}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={loading ? <Loader /> : null}
                    ItemSeparatorComponent={SeparatorComponent}

                />
            </View>
        ));
};

export default HotelReviews;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        flex: 1,
        backgroundColor: '#fff',
    },
    separator: {
        height: 1, 
        backgroundColor: '#e0e0e0', 
        marginHorizontal: 16, 
    },
    viewMoreButton: {
        padding: 12,
        backgroundColor: '#eee',
        alignItems: 'center',
        marginVertical: 12,
        borderRadius: 8,
    },
    viewMoreText: {
        fontSize: 16,
        color: '#333',
    }
});

