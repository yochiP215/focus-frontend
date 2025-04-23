import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { fetchReviewsByHotelId } from '@/services/reviewService';
import { useRouter } from 'expo-router';
type Review = {
    id: string;
    hotelId: string;
    rating: number;
    text: string;
    timestamp: string;
    pictures: string[];
};



const HotelReviews = () => {
    const mockReviews: Review[] = [
        {
            id: "3c04cd54-8c41-4b6f-b3a6-0d175a8f2cee",
            hotelId: "1",
            rating: 2.9,
            text: "Perfect for a weekend getaway.",
            timestamp: "2024-09-07T12:25:11.147576",
            pictures: []
        },
        {
            id: "e1607cfc-91eb-48a3-a027-91aee4033187",
            hotelId: "1",
            rating: 4.3,
            text: "The room was clean and the view was fantastic.",
            timestamp: "2024-09-28T12:25:11.147725",
            pictures: []
        },
        {
            id: "7b96905c-1f49-4921-bf00-dd692325e83b",
            hotelId: "2",
            rating: 4.6,
            text: "Too noisy at night but otherwise okay.",
            timestamp: "2024-11-09T12:25:11.148059",
            pictures: []
        }
    ];



    const router = useRouter();
    const { hotelId } = useLocalSearchParams(); // מקבל את ה-hotelId מה-URL


    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    //לאמיתי
    //   useEffect(() => {
    //     console.log(' hotelId:', hotelId);
    //     const loadReviews = async () => {
    //       try {
    //         const data = await fetchReviewsByHotelId( Array.isArray(hotelId) ? hotelId[0] : hotelId);
    //         console.log(' hotelId:', hotelId);
    //         setReviews(data);
    //       } catch (error) {
    //         console.error('Failed to load reviews:', error);
    //       } finally {
    //         setLoading(false);
    //       }
    //     };

    //     loadReviews();
    //   }, [hotelId]);

    //לדמה
    useEffect(() => {
        console.log('Using mock reviews for hotelId:', hotelId);
        const filtered = mockReviews.filter(
            (review) => review.hotelId === (Array.isArray(hotelId) ? hotelId[0] : hotelId)
        );
        setReviews(filtered);
        setLoading(false);
    }, [hotelId]);


    if (loading) {
        return <ActivityIndicator size="large" style={styles.loader} />;
    }
    
    const formatDateTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const time = date.toLocaleTimeString('he-IL', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        const formattedDate = date.toLocaleDateString('he-IL');
        return `${time}, ${formattedDate}`;
      };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>reviews for hotel</Text>
            <FlatList
                data={reviews}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
  
            <View style={styles.reviewCard}>
                <Text style={styles.name}>{item.text}</Text>
                <Text style={styles.rating}>rating: {item.rating}/5</Text>
                <Text style={styles.comment}>{formatDateTime(item.timestamp)}</Text>
            </View>
                )}
            />
            <View >
                <Pressable onPress={() => router.push('')}
                    style={{ marginBottom: 16 }}>
                    <Text style={{ fontSize: 16 }}>← חזור</Text>
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    loader: { flex: 1, justifyContent: 'center' },
    container: { flex: 1, padding: 16 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
    reviewCard: { padding: 12, borderBottomWidth: 1, borderColor: '#ccc' },
    name: { fontWeight: 'bold' },
    rating: { color: 'green' },
    comment: { marginTop: 4 }
});

export default HotelReviews;
