//הקוד // של ה- HotelDashboard
import React, { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth } from 'firebase/auth';
import app from '@/app/firebase/firebase';
import { Hotel } from '@/types/Hotel';
import HotelReviews from '@/components/HotelReviews';
import Loader from '@/components/Loader';
import ErrorScreen from '../Screens/ErrorScreen';
import { useTranslation } from 'react-i18next';
const HotelDashboard = () => {
  const [hotelData, setHotelData] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [showReviews, setShowReviews] = useState<boolean>(false);
  const router = useRouter();
  const { t } = useTranslation();
  const params = useLocalSearchParams();

  const hotelDataString = params.hotelData as string;

  useEffect(() => {
    try {
      if (hotelDataString) {
        const parsedHotel = JSON.parse(hotelDataString) as Hotel;
        console.log("Hotel data loaded:", parsedHotel);
        setHotelData(parsedHotel);
      } else {
        setError("Hotel data is missing.");
      }
    } catch (err) {
      setError("Failed to parse hotel data.");
    } finally {
      setLoading(false);
    }
  }, [hotelDataString]);

  useEffect(() => {
    console.log("this is dashbord");

    setLoading(true);
    setError(null);
    if (hotelData?.reviews.length === 0) {
      setError("No reviews found");
    }
    setLoading(false);
  }, []);


  useEffect(() => {
    const saveHotelToHistory = async (hotel: Hotel) => {
      try {
        const existingHistoryJSON = await AsyncStorage.getItem("recentlyViewedHotels");
        let history: Hotel[] = existingHistoryJSON ? JSON.parse(existingHistoryJSON) : [];
        const filteredHistory = history.filter(item => item.id !== hotel.id);
        const newHistory = [hotel, ...filteredHistory];

        await AsyncStorage.setItem("recentlyViewedHotels", JSON.stringify(newHistory));
        console.log(`History updated. Total items: ${newHistory.length}.`);


      }
      catch (e) {
        console.error("Failed to save hotel to AsyncStorage", e);
      }
    };

    if (hotelData) {
      saveHotelToHistory(hotelData);
    }
  }, [hotelData]);

  const handleNavigate = () => {
    const location = hotelData?.location;
    if (location?.latitude && location?.longitude) {
      const { latitude, longitude } = location;
      const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&travelmode=driving`;
      Linking.openURL(url)
        .catch(err => console.error("Failed to open URL:", err));
    } else {
      console.warn("Location data is missing");
    }
  };


  const handleStarPress = (rating: number) => {
    if (selectedRating === rating && showReviews) {
      setSelectedRating(null);
      setShowReviews(false);
    } else {
      setSelectedRating(rating);
      setShowReviews(true);
    }
  };

  const onAddReview = () => {
    const auth = getAuth(app);
    const uid = auth.currentUser?.uid;

    if (!uid) {
      Alert.alert(
        'Login Required',
        'To add a review, you need to be logged in. Would you like to log in now?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Log In',
            onPress: () => router.push('/Screens/Auth'),
          },
        ],
        { cancelable: true }
      );
      return;
    }

    if (!hotelData) {
      Alert.alert("Error", "Hotel data is not loaded yet. Cannot add review.");
      return;
    }


    router.push({
      pathname: '../Screens/addReview',
      params: {
        hotelId: String(hotelData?.id),
        hotelName: hotelData?.name,
      },
    });

    console.log('navigate to AddReview with:', hotelData?.id, uid, hotelData?.name);
  }


  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorScreen description={error} isError={true}/>;

  }

  if (!hotelData) {
    return <Text>Hotel not found.</Text>;
  }


  return (
    <View style={{ flex: 1 }} >
      <ScrollView contentContainerStyle={styles.container}>
        <Pressable onPress={() => router.back()} style={{ marginBottom: 16 }}>
          <Ionicons name="arrow-back" size={24} color="gray" />
        </Pressable>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{hotelData.name}</Text>
          <TouchableOpacity style={styles.navButton} onPress={handleNavigate}>
            <Ionicons name="location-sharp" size={24} color="#54a0ff" />
          </TouchableOpacity>
        </View>

        <Image source={{ uri: hotelData.pictures[0] }} style={styles.image} />
        <Text style={styles.location}>
          {hotelData.city}, {hotelData.country}
        </Text>

        <View style={styles.statsRowHorizontal}>
          <View style={styles.statItemHorizontal}>
            <Ionicons name="star" size={18} color="#ffc107" />
            <Text style={styles.statText}>{hotelData.rating?.toFixed(1)}</Text>
          </View>

          <View style={styles.statItemHorizontal}>
            <Ionicons name="chatbubble-ellipses-outline" size={18} color="#778ca3" />
            <Text style={styles.statText}>{hotelData.reviews?.length} {t('hotel.reviews')}</Text>
          </View>

          <View style={styles.statItemHorizontal}>
            <Ionicons name="heart" size={18} color="#e74c3c" />
            <Text style={styles.statText}>
              {hotelData.popularityScore} {t("hotel.likedThisHotel")}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('hotel.photos')}</Text>
          <FlatList
            horizontal={false}
            // numColumns={hotelData.pictures?.length || 1}
            numColumns={2}
            data={hotelData.pictures}
            renderItem={({ item }) => (
              <View style={{ flex: 1, marginRight: 10, marginBottom: 10 }}>
                <Image
                  source={{ uri: item }}
                  style={styles.dynamicImage}
                />
              </View>
            )}
            keyExtractor={(item, index) => index.toString()}
            scrollEnabled={false}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
          />
        </View>

        <View style={styles.reviewButtons}>
          <TouchableOpacity style={styles.addReviewButton} onPress={onAddReview}>
            <Ionicons name="create-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.buttonText}>{t('hotel.addReview')}</Text>
          </TouchableOpacity>
        </View>

        {/* Star rating filter */}
        <View style={styles.starsRow}>
          {Array.from({ length: 5 }).map((_, index) => {
            const isFilled = index < (selectedRating ?? 0);
            return (
              <TouchableOpacity key={index} onPress={() => handleStarPress(index + 1)}>
                <Ionicons
                  name={isFilled ? 'star' : 'star-outline'}
                  size={26}
                  color={isFilled ? '#ffc107' : '#bdc3c7'}
                  style={{ marginHorizontal: 6 }}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {hotelData.id && (
          <View >
            <HotelReviews filterRating={selectedRating} hotelId={hotelData.id} />

          </View>
        )}
        <View style={{
          bottom: 0,
          alignSelf: 'center',
          paddingBottom: 16
        }}>
          <TouchableOpacity
            style={styles.viewMoreButton}
            onPress={() => router.push(
              {
                pathname: '/Screens/AllReviews',
                params: { hotelId: hotelData.id, hotelName: hotelData.name }
              }
            )}
          >
            <Text style={styles.buttonText}>{t('hotel.viewMore')}</Text>

          </TouchableOpacity>
        </View>
      </ScrollView>


    </View>
  );

};

export default HotelDashboard;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  footerButtonContainer: {
    position: 'absolute', // קיבוע המיקום
    bottom: 0, // הצמדה לתחתית
    left: 0,
    right: 0,
    padding: 16, // ריווח פנימי מסביב לכפתור
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // רקע שקוף למחצה למראה יפה
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    flexWrap: 'wrap',
  },
  location: {
    fontSize: 15,
    color: '#7f8c8d',
    marginTop: 6,
    marginBottom: 20,
    fontWeight: '500',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statsRowHorizontal: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingVertical: 12,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statItemHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 16,
    color: '#34495e',
    fontWeight: '600',
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2c3e50',
  },
  dynamicImage: {
    height: 100,
    borderRadius: 10,
    backgroundColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    flex: 1,
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  starsRow: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 28,
  },
  reviewButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 12,
  },
  addReviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#54a0ff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#54a0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  viewMoreButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});