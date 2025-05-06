import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HotelList from '../components/HotelList';
// import Hotel from 'types/hotel';
interface Hotel {
    id: string;
    name: string;
    city: string;
    pictures: string[];
    averageRating: number;
    popularityScore: number;
  }
  
interface Props {
  hotels: Hotel[];
  lovedHotels: string[];
  setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
 


}

const MyFavorite: React.FC<Props> = ({ hotels, setLovedHotels, lovedHotels}) => {
  const favoriteHotels = hotels.filter((hotel) => lovedHotels.includes(hotel.id));

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Favorite Hotels</Text>
      <HotelList hotels={favoriteHotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels}   />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});

export default MyFavorite;
