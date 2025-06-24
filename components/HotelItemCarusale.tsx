import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, LogBox } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { toggleLoveHotel } from '../services/userServise';
import AsyncStorage from '@react-native-async-storage/async-storage';
import app from '@/app/firebase/firebase'
import { getAuth } from 'firebase/auth';
import { Hotel } from '../types/Hotel';
import { useLovedHotels } from '@/hooks/LovedHotelsContext';

interface Props {
  isLoved: boolean;
  hotel: Hotel;
}

const HotelItemCarusale: React.FC<Props> = ({ hotel, isLoved, }) => {
  const router = useRouter();
  const auth = getAuth(app);
  const user = auth.currentUser;
  const { toggleLovedHotel } = useLovedHotels();

  const handleToggleLoveHotel = () => {
    toggleLovedHotel(hotel.id, isLoved);
  };


  const handleHotelPress = (hotel: Hotel) => {
    router.push({
      pathname: "/reviews/[hotelId]",
      params: {
        hotelId: hotel.id,
        hotelData: JSON.stringify(hotel)
      }
    });
  };

  return (
    <View style={styles.hotelItem}>
      <TouchableOpacity onPress={() => handleHotelPress(hotel)}>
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
        <TouchableOpacity onPress={() => handleHotelPress(hotel)}>
          <Text style={styles.hotelName}>{hotel.name}</Text>
          <TouchableOpacity onPress={() => handleHotelPress(hotel)}>
            <Text style={styles.hotelCity}>{hotel.city}</Text>
          </TouchableOpacity>
        </TouchableOpacity>
        {/* ������������ ���� ���������� ����������
        <Text style={styles.hotelScore}>Popularity: {hotel.popularityScore}</Text>
        <Text style={styles.hotelScore}>Location: {hotel.location.latitude}, {hotel.location.longitude}</Text>*/}
        <Text style={styles.hotelRating}>{(hotel.rating).toFixed(1)}⭐</Text>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hotelItem: {
    width: 180,
    height: 220,
    borderRadius: 15,
    marginRight: 15,
    elevation: 3,
    borderWidth: 1, // מסגרת דקה
    borderColor: '#e0e0e0', // צבע אפור עדין
  },
  hotelImage: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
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

export default HotelItemCarusale;