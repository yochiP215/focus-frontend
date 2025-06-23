import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, FlatList, StyleSheet, Alert, TouchableOpacity, Linking, Modal, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Shadow } from 'react-native-shadow-2';
import { getAuth } from 'firebase/auth';
import app from '@/app/firebase/firebase';
import { Hotel } from '@/types/Hotel';
import HotelReviews from '@/components/HotelReviews';
import HotelFAQs from '@/components/HotelFAQs';
import Loader from '@/components/Loader';
import ErrorScreen from '../Screens/ErrorScreen';
import { useTranslation } from 'react-i18next';
import ImageGalleryModal from '@/components/ImageGalleryModal';
import HotelDescription from '@/components/HotelDescription';
import HotelPolicies from '@/components/HotelPolicies';
import RoomList from '@/components/RoomList';
import HotelFacilities from '@/components/HotelFacilities';
import { useLovedHotels } from '@/hooks/LovedHotelsContext';

const HotelDashboard = () => {
  const [hotelData, setHotelData] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);

  const [isPopupVisible, setPopupVisible] = useState(false);
  const [popupContent, setPopupContent] = useState({ icon: 'information-circle-outline' as keyof typeof Ionicons.glyphMap, title: '', message: '' });
  const popupTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [isGalleryVisible, setGalleryVisible] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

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
        /////////////////////////////////// -----------------------------------------------------------------                          קשור לFAQs וגם לסוגי חדרים וגם לטקסט תיאור של המלון                 ----------------------------------------------------------------------------------
        const parsedData = JSON.parse(hotelDataString) as Hotel;
        parsedData.description = "Welcome to The Grand Plaza, a sanctuary of luxury and comfort nestled in the heart of the city. Our hotel offers breathtaking views, world-class amenities, and unparalleled service. Each room is designed with your comfort in mind, featuring plush bedding, modern technology, and elegant decor. Whether you're here for business or leisure, our dedicated staff is here to make your stay unforgettable.";

        parsedData.faqs = [
          { question: 'Is breakfast included?', answer: 'Yes, a continental breakfast is included with all bookings.' },
          { question: 'What are the check-in and check-out times?', answer: 'Check-in is from 3:00 PM onwards, and check-out is until 11:00 AM.' },
          { question: 'Do you offer airport shuttle service?', answer: 'Yes, we offer a paid airport shuttle service. Please contact the front desk to arrange it.' },
          { question: 'Is there parking available?', answer: 'Yes, we have a private parking garage available for guests at a daily rate.' },
        ];
        parsedData.roomTypes = [
          {
            id: 'room1',
            name: 'Deluxe Queen Room',
            pricePerNight: 150,
            details: [
              { icon: 'people-outline', text: '2 Guests' },
              { icon: 'bed-outline', text: '1 Queen Bed' }
            ]
          },
          {
            id: 'room2',
            name: 'Ocean View Suite',
            pricePerNight: 280,
            details: [
              { icon: 'people-outline', text: '4 Guests' },
              { icon: 'bed-outline', text: '1 King Bed' },
              { icon: 'analytics-outline', text: 'Sea View' }
            ]
          },
          {
            id: 'room3',
            name: 'Family Room with Balcony',
            pricePerNight: 220,
            details: [
              { icon: 'people-outline', text: '4 Guests' },
              { icon: 'bed-outline', text: '1 King Bed' }
            ]
          }
        ];

        parsedData.policies = [
          {
            icon: 'time-outline',
            title: 'Check-in / Check-out',
            description: 'Check-in from 3:00 PM. Check-out until 11:00 AM. Early check-in subject to availability.'
          },
          {
            icon: 'card-outline',
            title: 'Security Deposit',
            description: 'A refundable security deposit of $100 is required upon arrival for incidentals.'
          },
          {
            icon: 'paw-outline',
            title: 'Pets',
            description: 'Pets are not allowed at this property.'
          },
          {
            icon: 'ban-outline',
            title: 'Cancellation',
            description: 'Cancellation policy varies by room type. Please check the room conditions when booking.'
          }
        ];
        parsedData.facilities = [
          { icon: 'wifi', name: 'Free WiFi' },
          { icon: 'restaurant-outline', name: 'Restaurant' },
          { icon: 'fitness-outline', name: 'Fitness Center' },
          { icon: 'car-sport-outline', name: 'Free Parking' },
          { icon: 'cafe-outline', name: 'Bar / Lounge' },
          { icon: 'water-outline', name: 'Swimming Pool' },
          { icon: 'business-outline', name: 'Business Center' },
          { icon: 'paw-outline', name: 'Pet Friendly' }
        ];

        setHotelData(parsedData);


        /////////////////////////////////// -----------------------------------------------------------------------------------------------------------------------------------------------------


        // setHotelData(JSON.parse(hotelDataString) as Hotel);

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

  const handleViewAllPhotos = () => {
    if (!hotelData) return;
    router.push({
      pathname: '/Screens/AllHotelPhotos',
      params: {
        pictures: JSON.stringify(hotelData.pictures),
        hotelName: hotelData.name,
        hotelData: JSON.stringify(hotelData),
      },
    });
  };

  const handlePhotoPress = (index: number) => {
    setGalleryStartIndex(index);
    setGalleryVisible(true);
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

  const { lovedHotels, toggleLovedHotel } = useLovedHotels();
  const [isLoved, setIsLoved] = useState(false);
  useEffect(() => {
    if (hotelData && lovedHotels) {
      setIsLoved(lovedHotels.includes(hotelData.id));
    }
  }, [lovedHotels, hotelData]);


  if (loading) return <Loader />;
  if (error) return <ErrorScreen description={error} isError={true} />;
  if (!hotelData) return <Text>Hotel not found.</Text>;


  let carouselData;
  const hasMoreThanFivePictures = hotelData.pictures.length > 5;
  const remainingPhotosCount = hotelData.pictures.length - 5;

  if (hasMoreThanFivePictures) {
    carouselData = [...hotelData.pictures.slice(0, 5), 'VIEW_ALL'];
  } else {
    carouselData = hotelData.pictures;
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <FlatList
        data={[1]}
        keyExtractor={(item) => item.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
        renderItem={() => (
          <>
            <View style={{ paddingHorizontal: 16 }}>
              <Pressable onPress={() => router.back()} style={{ marginTop: 16, marginBottom: 16 }}>
                <Ionicons name="arrow-back" size={24} color="gray" />
              </Pressable>
              <View style={styles.headerRow}>
                <Text style={styles.title}>{hotelData.name}</Text>
                <TouchableOpacity
                  onPress={() => toggleLovedHotel(hotelData.id, isLoved)}
                  style={styles.loveButton}
                >
                  <Ionicons
                    name={isLoved ? "heart" : "heart-outline"}
                    size={27}
                    color={isLoved ? "#e74c3c" : "#a9a9a9"}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.locationContainer} onPress={handleNavigate}>
                <Ionicons name="location-sharp" size={18} color="#54a0ff" />
                <Text style={styles.location}>
                  {hotelData.city}, {hotelData.country}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => handlePhotoPress(0)}>
              <Image source={{ uri: hotelData.pictures[0] }} style={styles.image} />
            </TouchableOpacity>

            <View style={{ paddingHorizontal: 16, marginTop: 20 }}>

              <Shadow
                distance={6}
                startColor={'#00000010'}
                offset={[0, 3]}
                style={{ width: '100%' }}
              >
                <View style={styles.statsRowHorizontal}>
                  <TouchableOpacity style={styles.statItemHorizontal} onPress={() => showAutoDismissPopup('star', 'Hotel Rating', `Average rating: ${hotelData.rating?.toFixed(1)} / 5`)}>
                    <Ionicons name="star" size={18} color="#ffc107" />
                    <Text style={styles.statText}>{hotelData.rating?.toFixed(1)}</Text>
                  </TouchableOpacity>
                  <View style={styles.separatorLine} />
                  <TouchableOpacity style={styles.statItemHorizontal} onPress={() => router.push({ pathname: '/Screens/AllReviews', params: { hotelId: hotelData.id, hotelName: hotelData.name } })}>
                    <Ionicons name="chatbubble-ellipses-outline" size={18} color="#778ca3" />
                    <Text style={styles.statText}>{hotelData.reviews?.length} {t('hotel.reviews')}</Text>
                  </TouchableOpacity>
                  <View style={styles.separatorLine} />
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
              </Shadow>
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>{t('hotel.photos')}</Text>
                <FlatList
                  data={carouselData}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item, index) => `carousel-${index}`}
                  contentContainerStyle={{ paddingHorizontal: 16 }}
                  ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
                  renderItem={({ item, index }) => {
                    if (item === 'VIEW_ALL') {
                      return (
                        <TouchableOpacity
                          style={styles.viewAllCenteredTextButton}
                          onPress={handleViewAllPhotos}
                        >
                          <Text style={styles.viewAllBlueText}>+{remainingPhotosCount}</Text>
                        </TouchableOpacity>
                      );
                    }
                    return (
                      <TouchableOpacity onPress={() => handlePhotoPress(index)}>
                        <Image
                          source={{ uri: item }}
                          style={styles.carouselImage}
                        />
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>

              {hotelData.description && (
                <HotelDescription description={hotelData.description} />
              )}

              {hotelData.facilities && (
                <HotelFacilities facilities={hotelData.facilities} />
              )}

              {hotelData.roomTypes && (
                <RoomList rooms={hotelData.roomTypes} />
              )}
            </View>



            <View style={{ paddingHorizontal: 16 }}>
              {hotelData.faqs && hotelData.faqs.length > 0 && (
                <HotelFAQs faqs={hotelData.faqs} />
              )}

              {hotelData.policies && (
                <HotelPolicies policies={hotelData.policies} />
              )}

              <View style={styles.addReviewContainer}>
                <TouchableOpacity style={styles.addReviewButton} onPress={onAddReview}>
                  <Ionicons name="add-circle-outline" size={24} color="#fff" style={{ marginRight: 10 }} />
                  <Text style={styles.buttonText}>{t('hotel.addReview')}</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { paddingLeft: 0 }]}>{t('Reviews')}</Text>
                <Text style={styles.filterInstruction}>Filter reviews by rating</Text>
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
                  <Text style={styles.buttonText}>{t('hotel.viewAll')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      />

      {hotelData && (
        <Modal
          visible={isGalleryVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setGalleryVisible(false)}
          statusBarTranslucent={true}
        >
          <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.85)', justifyContent: 'center' }}>
            <ImageGalleryModal
              pictures={hotelData.pictures}
              startIndex={galleryStartIndex}
              onClose={() => setGalleryVisible(false)}
            />
          </View>
        </Modal>
      )}

      <Modal
        animationType="fade"
        transparent={true}
        visible={isPopupVisible}
        onRequestClose={() => setPopupVisible(false)}
        statusBarTranslucent={true}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
          <View style={styles.popupOverlay}>
            <View style={styles.popupContainer}>
              <Ionicons name={popupContent.icon} size={32} color={getPopupIconColor(popupContent.icon)} style={styles.popupIcon} />
              <Text style={styles.popupTitle}>{popupContent.title}</Text>
              <Text style={styles.popupMessage}>{popupContent.message}</Text>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
export default HotelDashboard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  loveButton: {
    padding: 8,
    marginLeft: 16,
    transform: [{ translateY: 6 }],
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    flexWrap: 'wrap',
  },

  image: {
    width: '100%',
    height: 220, 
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
    color: '#54a0ff',
    fontWeight: '500',
  },
  statsRowHorizontal: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: 'white',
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
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2c3e50'
  },
  carouselImage: {
    width: 150,
    height: 100,
    borderRadius: 10,
    backgroundColor: '#e0e0e0',
  },
  viewAllCenteredTextButton: {
    height: 100,
    width: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewAllBlueText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#007bff',
  },
  filterInstruction: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 8,
  },
  addReviewContainer: {
    marginTop: 40,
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
  separatorLine: {
    width: 1,
    height: '60%',
    backgroundColor: '#e0e0e0',
  },
});