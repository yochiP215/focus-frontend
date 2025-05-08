import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router'; 
import { toggleLoveHotel } from '../services/hotelService';
import AsyncStorage from '@react-native-async-storage/async-storage';

// import Hotel from 'types/hotel';


interface Hotel {
  id: string;
  name: string;
  city: string;
  pictures: string[];
  averageRating: number;
  popularityScore: number;
  location: {
    latitude: number;
    longitude: number;
};
}

interface Props {
  isLoved: boolean;
  hotel: Hotel;
  lovedHotels : string[];
  setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
}

const HotelItem: React.FC<Props> = ({ hotel, setLovedHotels, isLoved,lovedHotels }) => {
  const router = useRouter();  


    
    const handleToggleLoveHotel = async () => {
      const updatedLovedHotels = isLoved
        ? lovedHotels.filter((id) => id !== hotel.id)
        : [...lovedHotels, hotel.id];
      // try {
      //   if (userId) {
      //     // משתמש מחובר – עדכון בשרת
      //     await toggleLoveHotel(userId, hotel.id, isLoved ? 'remove' : 'add');
      //   } else {
      //     await AsyncStorage.setItem('lovedHotels', JSON.stringify(updatedLovedHotels));
      //   }
      // } catch (error) {
      //   console.error('Failed to toggle loved hotel:', error);
      // }
      setLovedHotels(updatedLovedHotels);
  };

  const navigateToHotelReview = (hotelId: string, hotelName: string) => {
    router.push(`/reviews/${hotelId}?name=${hotelName}`);
  };

  return (
    <View style={styles.hotelItem}>
      <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id,hotel.name)}>
        <Image
          source={{ uri: hotel.pictures[0] }}
          style={styles.hotelImage}
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={handleToggleLoveHotel} style={{
    position: 'absolute',
    top: 10,
    left: 10,
    borderColor: 'gray',
  }}>
        <Icon name="heart" size={20} color={isLoved ? 'red' : 'white'} />
      </TouchableOpacity>

      <View style={styles.hotelInfo}>
        <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id, hotel.name)}>
          <Text style={styles.hotelName}>{hotel.name}</Text>
          <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id,hotel.name)}>
          <Text style={styles.hotelCity}>{hotel.city}</Text>
        </TouchableOpacity>
        </TouchableOpacity>
        {/* להוריד זה בשביל המיון */}
        <Text style={styles.hotelScore}>Popularity: {hotel.popularityScore}</Text>
          <Text style={styles.hotelScore}>Location: {hotel.location.latitude}, {hotel.location.longitude}</Text>
          <Text style={styles.hotelRating}>{hotel.averageRating}⭐</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hotelItem: {
    width: 180,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  hotelImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  hotelInfo: {
    padding: 10,
  },
  hotelName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  hotelCity: {
    fontSize: 14,
    color: '#777',
  },
  hotelRating: {
    fontSize: 14,
    color: '#444',
    fontWeight: 'bold',
  },
  hotelScore: {
    fontSize: 12,
    color: '#888',
  },
  
});

export default HotelItem;
