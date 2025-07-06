/**
 * A component that displays a compact hotel "card", designed for use in
 * horizontal lists, such as "Recently Viewed Hotels".
 * It shows a hotel's image, name, city, and star rating, and is fully pressable
 * to navigate to the hotel's detail page.
 * Unlike `HotelItem`, this component does not include a favorite button and is
 * intended for a more vertical layout within a horizontal list.
 *
 * @param {Hotel} item - The `Hotel` object with all hotel details.
 * @param {number} width - The width of the card, allowing for flexible use in different screens.
 * @param {() => void} onPress - The function to execute when the user presses the card.
 */
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import { Hotel } from '../types/Hotel';

interface PreviousHotelItemProps {
  item: Hotel;
  width: number;
  onPress: () => void;
}

const PreviousHotelItem: React.FC<PreviousHotelItemProps> = ({ item, width, onPress }) => {
  return (
    // The entire component is a button that navigates to the hotel's page
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View style={[styles.container, { width }]}>
        <View style={{ position: 'relative' }}>
          {/* Hotel Image */}
          <Image source={{ uri: item.pictures[0] }} style={styles.image} resizeMode="cover" />
        </View>
        
        {/* Hotel text information area */}
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.city}>{item.city}</Text>
          
          {/* Star rating display logic */}
          <View style={styles.ratingContainer}>
            {/* Create an array with a length of the floored rating, and display a full star for each item */}
            {[...Array(Math.floor(item.rating))].map((_, i) => (
              <FontAwesome key={`star-${item.id}-${i}`} name="star" size={14} color="#FFC107" />
            ))}
            {/* If the rating is not a whole number (i.e., it has a remainder), display a half star */}
            {item.rating % 1 !== 0 && (
              <FontAwesome name="star-half-o" size={14} color="#FFC107" />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fdfdfd',
    borderRadius: 14,
    padding: 10,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    height: 230,
    justifyContent: 'space-between',
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 8,
  },
  info: {
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
    marginBottom: 2,
  },
  city: {
    fontSize: 13,
    color: '#999',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
});

export default PreviousHotelItem;