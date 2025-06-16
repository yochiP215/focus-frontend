
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, FlatList, StyleSheet, Alert, ScrollView, TouchableOpacity, Linking, Modal, Pressable } from 'react-native';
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

  const [isPopupVisible, setPopupVisible] = useState(false);
  const [popupContent, setPopupContent] = useState({ icon: 'information-circle-outline' as keyof typeof Ionicons.glyphMap, title: '', message: '' });
  const popupTimerRef = useRef<NodeJS.Timeout | null>(null);

  const router = useRouter();
  const { t } = useTranslation();
  const params = useLocalSearchParams();
  const hotelDataString = params.hotelData as string;

  useEffect(() => {
    return () => {
      if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      if (hotelDataString) {
        setHotelData(JSON.parse(hotelDataString) as Hotel);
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
    if (hotelData) {
      const saveHotelToHistory = async (hotel: Hotel) => {
        try {
          const json = await AsyncStorage.getItem("recentlyViewedHotels");
          const history: Hotel[] = json ? JSON.parse(json) : [];
          const newHistory = [hotel, ...history.filter(item => item.id !== hotel.id)];
          await AsyncStorage.setItem("recentlyViewedHotels", JSON.stringify(newHistory));
        } catch (e) {
          console.error("Failed to save hotel to AsyncStorage", e);
        }
      };
      saveHotelToHistory(hotelData);
    }
  }, [hotelData]);

  const handleNavigate = () => {
    const location = hotelData?.location;
    if (location?.latitude && location?.longitude) {
      const url = `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}&travelmode=driving`;
      Linking.openURL(url).catch(err => console.error("Failed to open URL:", err));
    }
  };

  const handleStarPress = (rating: number) => {
    setSelectedRating(prev => (prev === rating ? null : rating));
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
        hotelId: String(hotelData.id),
        hotelName: hotelData.name,
      },
    });

    console.log('navigate to AddReview with:', hotelData?.id, uid, hotelData?.name);
  }




  const showAutoDismissPopup = (icon: keyof typeof Ionicons.glyphMap, title: string, message: string) => {
    if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    setPopupContent({ icon, title, message });
    setPopupVisible(true);
    popupTimerRef.current = setTimeout(() => {
      setPopupVisible(false);
    }, 2500);
  };

  const getPopupIconColor = (iconName: keyof typeof Ionicons.glyphMap) => {
    switch (iconName) {
      case 'star': return '#ffc107';
      case 'heart': return '#e74c3c';
      default: return '#54a0ff';
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorScreen description={error} isError={true} />;
  if (!hotelData) return <Text>Hotel not found.</Text>;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Pressable onPress={() => router.back()} style={{ marginBottom: 16 }}>
          <Ionicons name="arrow-back" size={24} color="gray" />
        </Pressable>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{hotelData.name}</Text>
        </View>

        <TouchableOpacity style={styles.locationContainer} onPress={handleNavigate}>
          <Ionicons name="location-sharp" size={18} color="#7f8c8d" />
          <Text style={styles.location}>
            {hotelData.city}, {hotelData.country}
          </Text>
        </TouchableOpacity>

        <Image source={{ uri: hotelData.pictures[0] }} style={styles.image} />

        <View style={styles.statsRowHorizontal}>
          <TouchableOpacity style={styles.statItemHorizontal} onPress={() => showAutoDismissPopup('star', 'Hotel Rating', `Average rating: ${hotelData.rating?.toFixed(1)} / 5`)}>
            <Ionicons name="star" size={18} color="#ffc107" />
            <Text style={styles.statText}>{hotelData.rating?.toFixed(1)}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.statItemHorizontal} onPress={() => router.push({ pathname: '/Screens/AllReviews', params: { hotelId: hotelData.id, hotelName: hotelData.name } })}>
            <Ionicons name="chatbubble-ellipses-outline" size={18} color="#778ca3" />
            <Text style={styles.statText}>{hotelData.reviews?.length} {t('hotel.reviews')}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.statItemHorizontal}
            onPress={() => {
              if (hotelData.popularityScore && hotelData.popularityScore > 0) {
                showAutoDismissPopup('heart', 'Popularity', `${hotelData.popularityScore} ${hotelData.popularityScore === 1 ? 'person' : 'people'} liked this.`);
              } else {
                showAutoDismissPopup('heart', 'Popularity', 'Be the first to like this hotel!');
              }
            }}
          >
            <Ionicons name="heart" size={18} color="#e74c3c" />
            <Text style={styles.statText}>{hotelData.popularityScore || 0} {t("hotel.likedThisHotel")}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('hotel.photos')}</Text>
          <FlatList
            data={hotelData.pictures}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => `photo-${index}`}
            renderItem={({ item }) => (
              <Image
                source={{ uri: item }}
                style={styles.carouselImage}
              />
            )}
            ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
          />
        </View>

        <View style={styles.addReviewContainer}>
          <TouchableOpacity style={styles.addReviewButton} onPress={onAddReview}>
            <Ionicons name="add-circle-outline" size={24} color="#fff" style={{ marginRight: 10 }} />
            <Text style={styles.buttonText}>{t('hotel.addReview')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('Reviews')}</Text>
          <Text style={styles.filterInstruction}>{(t('filterRating'))}</Text>
          <View style={styles.starsRow}>
            {Array.from({ length: 5 }).map((_, index) => (
              <TouchableOpacity key={index} onPress={() => handleStarPress(index + 1)}>
                <Ionicons
                  name={selectedRating && selectedRating > index ? 'star' : 'star-outline'}
                  size={28}
                  color={selectedRating && selectedRating > index ? '#ffc107' : '#bdc3c7'}
                  style={{ marginHorizontal: 8 }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {hotelData.id && <HotelReviews hotelId={hotelData.id} filterRating={selectedRating} />}

        <View style={{ alignSelf: 'center', paddingBottom: 16, marginTop: 16 }}>
          <TouchableOpacity style={styles.viewMoreButton} onPress={() => router.push({ pathname: '/Screens/AllReviews', params: { hotelId: hotelData.id, hotelName: hotelData.name } })}>
            <Text style={styles.buttonText}>{t('hotel.viewMore')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal animationType="fade" transparent={true} visible={isPopupVisible} onRequestClose={() => setPopupVisible(false)}>
        <View style={styles.popupOverlay}>
          <View style={styles.popupContainer}>
            <Ionicons name={popupContent.icon} size={32} color={getPopupIconColor(popupContent.icon)} style={styles.popupIcon} />
            <Text style={styles.popupTitle}>{popupContent.title}</Text>
            <Text style={styles.popupMessage}>{popupContent.message}</Text>
          </View>
        </View>
      </Modal>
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
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: '#e0e0e0',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    alignSelf: 'flex-start',
    gap: 6,
  },
  location: {
    fontSize: 15,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  statsRowHorizontal: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  statItemHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statText: {
    fontSize: 16,
    color: '#34495e',
    fontWeight: '600',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2c3e50',
  },
  carouselImage: {
    width: 150,
    height: 100,
    borderRadius: 10,
    backgroundColor: '#e0e0e0',
  },
  filterInstruction: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 8,
  },
  addReviewContainer: {
    marginVertical: 16,
    alignItems: 'center',
  },
  addReviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#54a0ff',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    elevation: 4,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  viewMoreButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 3,
  },
  popupOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 30,
  },
  popupContainer: {
    width: '100%',
    maxWidth: 350,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 10,
  },
  popupIcon: {
    marginBottom: 12,
  },
  popupTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D2939',
    marginBottom: 6,
  },
  popupMessage: {
    fontSize: 15,
    color: '#667085',
    textAlign: 'center',
    lineHeight: 22,
  },
});
