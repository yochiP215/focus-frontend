import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, Pressable, Text, StyleSheet } from 'react-native';
import ReviewCard from '@/components/ReviewCard';
import { fetchAllReviewsByHotelId } from '@/services/reviewService';
import { Review } from '@/types/Review';
import Loader from '@/components/Loader';
import ErrorScreen from '@/app/Screens/ErrorScreen';
import { getUser } from '../../api/AuthService';
import { User } from '@/types/User';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';

const LIMIT = 10;

const SeparatorComponent = () => <View style={styles.separator} />;

const AllReview: React.FC = ({ }) => {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [offset, setOffset] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [usersMap, setUsersMap] = useState<Record<string, User>>({});
    const router = useRouter();
    const { hotelId, hotelName } = useLocalSearchParams<{ hotelId: string, hotelName: string }>();
    const { t, i18n } = useTranslation();
    const isRTL = i18n.dir() === 'rtl';
    const loadMoreReviews = useCallback(async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        try {

            const newReviews: Review[] = await fetchAllReviewsByHotelId(hotelId, LIMIT, offset);

            if (newReviews.length > 0) {
                setReviews(prev => [...prev, ...newReviews]);
                setOffset(prev => prev + 1);

                const userdids = [...new Set(newReviews.map(review => review.userId))];
                const usermapres = await fetchUsersByIds(userdids);
                setUsersMap(prev => ({ ...prev, ...usermapres }));
            }

            if (newReviews.length < LIMIT) {
                setHasMore(false);
            }
        } catch (error) {
            console.error('Failed to load reviews:', error);
            setError('Failed to load reviews. Please try again later.');
        } finally {
            setLoading(false);
        }
    }, [hotelId, offset, loading, hasMore]);

    const fetchUsersByIds = async (userIds: string[]) => {
        try {
            const usersMap: Record<string, any> = {};
            const promises = userIds.map(async (userId) => {
                const userData = await getUser(userId);
                usersMap[userId] = userData;
            });
            await Promise.all(promises);
            return usersMap;
        } catch (error) {
            console.error('Error fetching multiple users:', error);
            throw error;
        }
    };

    useEffect(() => {
        loadMoreReviews();
    }, []);


    // פונקציה זו בודקת אם המידע על המשתמש כבר נטען לפני שהיא מרנדרת את הכרטיס
    const renderReviewItem = ({ item }: { item: Review }) => {
        const user = usersMap[item.userId];
        if (!user) {
            return null;
        }
        return <ReviewCard review={item} displayedReviews={reviews} setDisplayedReviews={setReviews} user={user} />;
    };

    if (loading && reviews.length === 0) return <Loader />;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
            <Text style={[styles.headerTitle, { textAlign: isRTL ? 'right' : 'left' }]}>
                    {`${t('Reviews for')}\n${hotelName}`}
                </Text>
                <Pressable onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={26} color="#333" />
                </Pressable>
               
            </View>

            {error ? (
                <ErrorScreen description={error} />
            ) : (
                <FlatList
                    data={reviews}
                    keyExtractor={(item) => item.id}
                    renderItem={renderReviewItem} // שימוש בפונקציה החדשה
                    onEndReached={loadMoreReviews}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={loading ? <Loader /> : null}
                    ItemSeparatorComponent={SeparatorComponent}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f7f7',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 10,
        paddingBottom: 10,
        paddingHorizontal: 15,
        width: '100%',
        backgroundColor: '#f7f7f7',
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        flex: 1,
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginLeft: 6,
    },
    separator: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginHorizontal: 16,
    },
});

export default AllReview;