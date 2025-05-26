import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HotelList from '../components/HotelList';
import {Hotel} from '../types/Hotel';

  
interface Props {
  hotels: Hotel[];
  lovedHotels: string[];
  setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
  onEndReached: () => void;
  loading: boolean;
}

const MyFavorite: React.FC<Props> = ({ hotels, setLovedHotels, lovedHotels,onEndReached,loading}) => {
  const favoriteHotels = hotels.filter((hotel) => lovedHotels.includes(hotel.id));
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Favorite Hotels</Text>
      <HotelList hotels={favoriteHotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} onEndReached={onEndReached} loading={loading}   />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
marginTop: 20,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});

export default MyFavorite;
