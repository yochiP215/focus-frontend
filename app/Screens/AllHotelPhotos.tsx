// -------------------------------------------------------------
// AllHotelPhotosScreen (app/Screens/AllHotelPhotos.tsx)
// -------------------------------------------------------------
// A screen that displays all of a hotel's photos in a modern grid.
//
// Responsibilities:
// - Displays all photos in a 2-column grid.
// - Allows opening any photo in a fullscreen gallery modal.
// - Features a floating, blurred header and a back button to the hotel dashboard.
//
// Key Dependencies:
// - React Native, expo-router, expo-blur, Ionicons, and internal components (PhotoGridItem, ImageGalleryModal).
//
// Props:
// - None directly. Loads `pictures`, `hotelName`, and `hotelData` from navigation params.
//
// Main State:
// - `isGalleryVisible`: Toggles the gallery modal.
// - `galleryStartIndex`: The starting index for the gallery.
//
// Core Logic:
// - Loads photo URLs and hotel data from route params.
// - Dynamically calculates grid item size based on screen width.
// - Opens the fullscreen gallery on photo press.
// - Uses FlatList for efficient grid rendering.
// -------------------------------------------------------------

import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Dimensions, SafeAreaView, Modal } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import ImageGalleryModal from '@/components/ImageGalleryModal';
import { Hotel } from '@/types/Hotel';
import PhotoGridItem from '@/components/PhotoGridItem';

const NUM_COLUMNS = 2;
const SPACING = 16;

const AllHotelPhotosScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [isGalleryVisible, setGalleryVisible] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

  const { hotelName, pictures, hotelDataString } = useMemo(() => {
    const name = params.hotelName as string;
    const picString = params.pictures as string;
    const dataString = params.hotelData as string;
    try {
      return {
        hotelName: name,
        pictures: picString ? JSON.parse(picString) : [],
        hotelDataString: dataString
      };
    } catch (e) {
      console.error("Failed to parse parameters:", e);
      return { hotelName: name, pictures: [], hotelDataString: null };
    }
  }, [params.hotelName, params.pictures, params.hotelData]);

  const imageSize = useMemo(() => {
    const screenWidth = Dimensions.get('window').width;
    const totalContentWidth = screenWidth - (SPACING * (NUM_COLUMNS + 1));
    return totalContentWidth / NUM_COLUMNS;
  }, []);

  /**
   * Navigates back to the hotel dashboard.
   * If hotelData is available, it navigates to the hotel's main screen.
   * Otherwise, it falls back to a simple router.back().
   */
  const handleNavigateToDashboard = useCallback(() => {
    if (!hotelDataString) {
      console.error("Hotel data is missing, cannot navigate. Going back instead.");
      router.back();
      return;
    }

    try {
      const hotelDataObject: Hotel = JSON.parse(hotelDataString);
      router.replace({
        pathname: '/reviews/[hotelId]',
        params: {
          hotelData: hotelDataString,
          hotelId: hotelDataObject.id,
        },
      });
    } catch (e) {
      console.error("Failed to parse hotel data before navigating back to dashboard:", e);
      router.back();
    }
  }, [router, hotelDataString]);

  /**
   * Opens the fullscreen gallery modal starting at the selected photo's index.
   */
  const handlePhotoPress = useCallback((index: number) => {
    setGalleryStartIndex(index);
    setGalleryVisible(true);
  }, []);

  /**
   * Renders a single photo item in the grid.
   */
  const renderGridItem = useCallback(({ item, index }: { item: string; index: number }) => (
    <PhotoGridItem
      item={item}
      size={imageSize}
      onPress={() => handlePhotoPress(index)}
    />
  ), [imageSize, handlePhotoPress]);

  const ListHeader = () => <View style={{ height: 100 }} />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={pictures}
        keyExtractor={(item, index) => `${item}-${index}`}
        numColumns={NUM_COLUMNS}
        renderItem={renderGridItem}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.listContentContainer}
        columnWrapperStyle={{ gap: SPACING }}
        showsVerticalScrollIndicator={false}
      />

      <BlurView intensity={80} tint="light" style={styles.floatingHeader}>
        <Text style={styles.title} numberOfLines={1}>{hotelName} photos</Text>
      </BlurView>

      <Pressable style={styles.dashboardButton} onPress={handleNavigateToDashboard}>
        <Ionicons name="return-up-back-outline" size={24} color="#FFFFFF" />
      </Pressable>

      <Modal
        visible={isGalleryVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setGalleryVisible(false)}
        statusBarTranslucent={true}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.85)' }}>
          <ImageGalleryModal
            pictures={pictures}
            startIndex={galleryStartIndex}
            onClose={() => setGalleryVisible(false)}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default AllHotelPhotosScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  floatingHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 55,
    paddingBottom: 15,
    paddingHorizontal: SPACING,
    zIndex: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
    letterSpacing: 0.3,
  },
  listContentContainer: {
    paddingHorizontal: SPACING,
    paddingBottom: 100,
  },
  dashboardButton: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    backgroundColor: '#007AFF',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});