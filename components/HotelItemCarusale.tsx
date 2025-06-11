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
  // lovedHotels: string[];
  // setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
}

const HotelItemCarusale: React.FC<Props> = ({ hotel ,isLoved, }) => {
  const router = useRouter();
  const auth = getAuth(app);
  const user = auth.currentUser;
  const { toggleLovedHotel } = useLovedHotels();
  // const handleToggleLoveHotel = async () => {
  //   try { 
  //     if (user?.uid && hotel?.id) {
  //       const updatedList = await toggleLoveHotel(user.uid, hotel.id, isLoved ? 'remove' : 'add');
  //       setLovedHotels(updatedList); // שימוש ברשימה שחוזרת מהשרת
  //     } else {
  //       // משתמש לא מחובר – נעדכן ידנית ושומרים ב־AsyncStorage
  //       const updatedLovedHotels = isLoved
  //         ? lovedHotels.filter((id) => id !== hotel.id)
  //         : [...lovedHotels, hotel.id];
  //       await AsyncStorage.setItem('lovedHotels', JSON.stringify(updatedLovedHotels));
  //       setLovedHotels(updatedLovedHotels);
  //     }
  //   } catch (error) {
  //     console.error('Failed to toggle loved hotel:', error);
  //   }
  // };
  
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
        <Text style={styles.hotelScore}>Location: {hotel.location.latitude}, {hotel.location.longitude}</Text>
        <Text style={styles.hotelRating}>{hotel.rating}⭐</Text>*/}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hotelItem: {
    width: 180,
    height: 180,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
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

export default HotelItemCarusale;