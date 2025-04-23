import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { fetchReviewsByHotelId } from '../services/reviewService'; 

type RootStackParamList = {
  HotelReviews: { hotelId: string };
};

type HotelReviewsRouteProp = RouteProp<RootStackParamList, 'HotelReviews'>;

type Review = {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
};

const HotelReviews: React.FC = () => {
  const route = useRoute<HotelReviewsRouteProp>();
  const { hotelId } = route.params;
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const data = await fetchReviewsByHotelId(hotelId);
        setReviews(data);
      } catch (error) {
        console.error('Failed to load reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, [hotelId]);

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ביקורות על המלון</Text>
      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.reviewCard}>
            <Text style={styles.name}>{item.reviewerName}</Text>
            <Text style={styles.rating}>דירוג: {item.rating}/5</Text>
            <Text style={styles.comment}>{item.comment}</Text>
          </View>
        )}
      />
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
