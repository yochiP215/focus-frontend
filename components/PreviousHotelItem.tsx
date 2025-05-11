import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import { Hotel } from '../types/Hotel';

interface PreviousHotelItemProps {
  item: Hotel;
  width: number;
  onToggleFavorite: (hotelId: string, isFavorite: boolean) => void;
  onPress: () => void;
}

const PreviousHotelItem: React.FC<PreviousHotelItemProps> = ({ item, width, onToggleFavorite, onPress }) => {
  const [isFavorite, setIsFavorite] = useState(item.isFavorite);

  const toggleFavorite = () => {
    const newVal = !isFavorite;
    setIsFavorite(newVal);
    onToggleFavorite(item.id, newVal);
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View style={[styles.container, { width }]}>
        <View style={{ position: 'relative' }}>
          <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
          <TouchableOpacity onPress={toggleFavorite} style={styles.favoriteButton}>
            <FontAwesome name={isFavorite ? 'heart' : 'heart-o'} size={20} color={isFavorite ? 'red' : 'gray'} />
          </TouchableOpacity>
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.city}>{item.city}</Text>
          <View style={styles.ratingContainer}>
            {[...Array(Math.floor(item.rating))].map((_, i) => (
              <FontAwesome key={`star-${item.id}-${i}`} name="star" size={14} color="#FFC107" />
            ))}
            {item.rating % 1 !== 0 && (
              <FontAwesome name="star-half-o" size={14} color="#FFC107" />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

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
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
    zIndex: 10,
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
