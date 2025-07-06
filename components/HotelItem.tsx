// ----- HotelItem Component & renderRatingStars Function -----
//
// This file contains the `HotelItem` component, which represents a single item in a hotel list.
// It displays a hotel's image, name, city, and rating, and includes a "heart" icon
// to add or remove it from favorites. The entire component is pressable, navigating
// to the hotel's detail page. The file also includes a helper function, `renderRatingStars`,
// which generates the visual star rating display.
//
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Hotel } from '@/types/Hotel';
import { useLovedHotels } from '@/hooks/LovedHotelsContext'; // Hook for managing favorites

// ----- renderRatingStars Function -----
//
// A helper function that takes a numeric rating and returns an array of star icons.
// It correctly handles full, half, and empty stars.
// For example, a rating of 4.5 will result in 4 full stars and one half-star.
//
const renderRatingStars = (rating: number): JSX.Element[] => {
  const fullStars = Math.floor(rating); // Number of full stars
  const hasHalfStar = rating - fullStars >= 0.5; // Check for a half star
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0); // Number of empty stars
  const stars = [];

  // Add full stars to the array
  for (let i = 0; i < fullStars; i++) {
    stars.push(<FontAwesome key={`full-${i}`} name="star" size={16} color="#FFC107" />);
  }
  // Add a half star if needed
  if (hasHalfStar) {
    stars.push(<FontAwesome key="half" name="star-half-o" size={16} color="#FFC107" />);
  }
  // Add empty stars to complete the set of 5
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FontAwesome key={`empty-${i}`} name="star-o" size={16} color="#FFC107" />);
  }
  return stars;
};

/**
 * A component representing a single hotel in a list.
 * @param {Hotel} hotel - The Hotel object containing all details.
 * @param {boolean} isLoved - A boolean indicating if the hotel is currently a favorite.
 * @param {() => void} onPress - The function to execute when the hotel item is pressed.
 */
const HotelItem: React.FC<{ hotel: Hotel; isLoved: boolean; onPress: () => void; }> = ({ hotel, isLoved, onPress }) => {
  // Use the custom hook to get the function for toggling favorite status.
  const { toggleLovedHotel } = useLovedHotels();

  // Toggles the favorite status when the heart icon is pressed.
  const handleToggleLoveHotel = () => {
    toggleLovedHotel(hotel.id, isLoved);
  };

  return (
    // The entire component is a button that navigates to the hotel's page
    <TouchableOpacity onPress={onPress} style={styles.hotelItem}>
      {/* Hotel Image */}
      <Image source={{ uri: hotel.pictures[0] }} style={styles.hotelImage} />

      {/* Hotel Text Information */}
      <View style={styles.hotelInfo}>
        <Text style={styles.hotelName}>{hotel.name}</Text>
        <Text style={styles.hotelCity}>{hotel.city}</Text>
        {/* Star Rating Display */}
        <View style={styles.ratingContainer}>{renderRatingStars(hotel.rating)}</View>
      </View>

      {/* Favorite (Heart) Button */}
      <TouchableOpacity style={styles.favoriteButton} onPress={handleToggleLoveHotel}>
        <FontAwesome
          // The icon's appearance (full/empty heart) and color depend on the `isLoved` prop
          name={isLoved ? 'heart' : 'heart-o'}
          size={24}
          color={isLoved ? 'red' : 'gray'}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  hotelItem: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  hotelImage: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginRight: 16,
  },
  hotelInfo: {
    flex: 1, // Allows this section to take up all available space
  },
  hotelName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  hotelCity: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  favoriteButton: {
    padding: 8, // Increases the touchable area around the heart icon
  },
});

export default HotelItem;