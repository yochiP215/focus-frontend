
import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import ReviewCard from '@/components/ReviewCard';
import { fetchAllReviewsByHotelId } from '@/services/reviewService';
import { Review } from '@/types/Review';
import Loader from '@/components/Loader';
import ErrorScreen from '@/app/Screens/ErrorScreen';

interface props {
    hotelId: string;
}
const LIMIT = 10;

const AllReview: React.FC<props> = ({ hotelId }) => {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [offset, setOffset] = useState(0);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const loadMoreReviews = useCallback(async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        try {
            const newReviews = await fetchAllReviewsByHotelId(hotelId, LIMIT, offset);
            setReviews(prev => [...prev, ...newReviews]);
            setOffset(prev => prev + LIMIT);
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

    useEffect(() => {
        loadMoreReviews();
    }, []);
    if (loading)
        return <Loader />;
    return (
        error ? (
            <ErrorScreen description={error} />
        ) : (
            <View style={{ flex: 1, padding: 10 }}>

                <FlatList
                    data={reviews}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <ReviewCard review={item} displayedReviews={reviews} setDisplayedReviews={setReviews} />}
                    onEndReached={loadMoreReviews}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={loading ? <Loader /> : null}
                />
            </View>
        ));
};

export default AllReview;
