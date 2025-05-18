import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Pressable, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { fetchReviewsByHotelId } from '@/services/reviewService';
import { fetchUserByHotelId } from '@/services/userServise';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import Loader from '@/components/Loader';
import HotelReviews from '@/components/HotelReviews';
const DasBord = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // const router = useRouter();
  // const { hotelId,name: hotelName } = useLocalSearchParams(); // מקבל את ה-hotelId מה-URL
  // const [reviews, setReviews] = useState<Review[]>([]);
  // const [users, setUsers] = useState<Record<string, User>>({});

  //לאמיתי
  //   useEffect(() => {
  //     console.log(' hotelId:', hotelId);
  //טעינת הביקורות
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
  //טעינת המשתמשים
  //  const loadUsersFromReviews = async (reviewData: Review[]): Promise<Record<string, User>> => {
  //     const uniqueUserIds = [...new Set(reviewData.map(r => r.userId))];
  //     const usersMap: Record<string, User> = {};
  //     await Promise.all(
  //       uniqueUserIds.map(async (userId) => {
  //         try {
  //           const user = await fetchUserByHotelId(userId);
  //           usersMap[userId] = user;
  //         } catch (err) {
  //           console.error(`Error loading user ${userId}`, err);
  //         }
  //       })
  //     );

  //     setUsers(usersMap) ;
  //   };

  //     loadReviews();
  //loadUsersFromReviews();
  //   }, [hotelId]);


  // if (loading) {
  //   return <Loader/>
  // }
useEffect(() => {
  setLoading(true);
  setError(null);
  if(reviewsJson.length === 0){
    setError("No reviews found");
  }
  setLoading(false);
}, []);

  const reviewsJson: string = JSON.stringify([
    {
      "id": "3c04cd54-8c41-4b6f-b3a6-0d175a8f2cee",
      "hotelId": "1",
      "userId": "1",
      "rating": 3,
      "text": "The hotel was amazing with a beautiful view of the beach.",
      "timestamp": "2025-05-14T09:30:00Z",
      "pictures": [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        "https://images.unsplash.com/photo-1501117716987-c8e1ecb210d9"
      ]
    },
    {
      "id": "e1607cfc-91eb-48a3-a027-91aee4033187",
      "hotelId": "1",
      "userId": "2",
      "rating": 3.5,
      "text": "Good service but the rooms were a bit small.",
      "timestamp": "2025-05-13T14:45:00Z",
      "pictures": [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
      ]
    },
    {
      "id": "e1607cfc-91eb-48a3-a027-91aee4033187",
      "hotelId": "1",
      "userId": "3",
      "rating": 3.5,
      "text": "Good service but the rooms were a bit small.",
      "timestamp": "2025-04-13T14:45:00Z",
      "pictures": [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
      ]
    },
    {
      "id": "e1607cfc-91eb-48a3-a027-91aee4033187",
      "hotelId": "1",
      "userId": "4",
      "rating": 3.5,
      "text": "Good service but the rooms were a bit small.",
      "timestamp": "2025-05-11T14:45:00Z",
      "pictures": [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
      ]
    },
  ]);
  
  
  
  return (
    <HotelReviews reviews={JSON.parse(reviewsJson)}  loading={loading} error={error}/>
  );
};

const styles = StyleSheet.create({
  
});

export default DasBord;
