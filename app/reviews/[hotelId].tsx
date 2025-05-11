import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Pressable, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { fetchReviewsByHotelId } from '@/services/reviewService';
import { fetchUserByHotelId } from '@/services/userServise';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
type Review = {
  id: string;
  hotelId: string;
  userId: string;
  rating: number;
  text: string;
  timestamp: string;
  pictures: string[];
};

type User = {
  userId: string;
  userName: string;
  profilePic: string;
};

const HotelReviews = () => {
  
  
  const mockReviews: Review[] = [
    {
      id: "3c04cd54-8c41-4b6f-b3a6-0d175a8f2cee",
      hotelId: "1",
      userId: "1",
      rating: 3.67,
      text: "Perfect for a weekend getaway.",
      timestamp: "2024-09-07T12:25:11.147576",
      pictures: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
        'https://images.unsplash.com/photo-1501117716987-c8e1ecb210d9'
      ]
    },
    {
      id: "e1607cfc-91eb-48a3-a027-91aee4033187",
      hotelId: "1",
      userId: "2",
      rating: 4.3,
      text: "The room was clean and the view was fantastic.",
      timestamp: "2024-09-28T12:25:11.147725",
      pictures: [
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b'
      ]
    },
    {
      id: "7b96905c-1f49-4921-bf00-dd692325e83b",
      hotelId: "3",
      userId: "3",
      rating: 4.6,
      text: "Too noisy at night but otherwise okay.",
      timestamp: "2024-11-09T12:25:11.148059",
      pictures: [
        'https://images.unsplash.com/photo-1600585153759-6fe3b79a4c3b',
        'https://images.unsplash.com/photo-1604014237744-066bc78f2221',
        'https://images.unsplash.com/photo-1560347876-aeef00ee58a1'
      ]
    }
  ];

  const mockUsers: Record<string, User> = {
    '1': {
      userId: '1',
      userName: 'דניאל לוי',
      profilePic: 'https://randomuser.me/api/portraits/men/31.jpg',
    },
    '2': {
      userId: '2',
      userName: 'שרה כהן',
      profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    '3': {
      userId: '3',
      userName: 'יוסי מזרחי',
      profilePic: 'https://randomuser.me/api/portraits/men/77.jpg',

    },
    '4': {
      userId: '4',
      userName: 'רות בן-דוד',
      profilePic: 'https://randomuser.me/api/portraits/women/12.jpg',
    },
  };


  const router = useRouter();
  const { hotelId,name: hotelName } = useLocalSearchParams(); // מקבל את ה-hotelId מה-URL
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<Record<string, User>>({});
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
  const renderStars = (rating: number) => {
    const stars = [];
    const validRating = Math.min(5, Math.max(0, rating));
    const fullStars = Math.floor(validRating);
    const hasHalfStar = validRating % 1 > 0; 
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Icon key={i} name="star" size={16} color="gold" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Icon key={i} name="star-half-full" size={16} color="gold" />
        );
      } else {
        stars.push(
          <Icon key={i} name="star-o" size={16} color="#ccc" />
        );
      }
    }
  
    return <View style={{ flexDirection: 'row' }}>{stars}</View>;
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>reviews from {hotelName}</Text>
      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          //   const user = users[item.userId];
          const user = mockUsers[item.userId];
          return (

            <View style={styles.reviewCard}>
              {user && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <Image
                    source={{ uri: user.profilePic }}
                    style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }}
                  />
                  <Text style={styles.name}>{user.userName}</Text>
                </View>
              )}
              <Text style={styles.name}>{hotelName}</Text>
              <Text>{item.text}</Text>
              <Text style={styles.rating}>{renderStars(item.rating)}</Text>
              <Text style={styles.comment}>{formatDateTime(item.timestamp)}</Text>
              {item.pictures.length > 0 && (
                <FlatList
                  data={item.pictures}
                  keyExtractor={(uri, index) => `${item.id}-pic-${index}`}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.imageList}
                  renderItem={({ item: uri }) => (
                    <Image
                      source={{ uri }}
                      style={styles.reviewImage}
                      resizeMode="cover"
                    />
                  )}
                />
              )}

            </View>

          );
        }}
      />
      <Pressable onPress={() => router.back()} style={{ marginBottom: 16 }}>
        <Text style={{ fontSize: 16 }}>← bake</Text>
      </Pressable>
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
  comment: { marginTop: 4 },
  imageList: {
    marginTop: 10,
  },
  reviewImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});

export default HotelReviews;

