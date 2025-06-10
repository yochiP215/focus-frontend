import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HotelList from '../components/HotelList';
import {Hotel} from '../types/Hotel';
import { useTranslation } from 'react-i18next';
  
interface Props {
  hotels: Hotel[];
  lovedHotels: string[];
  setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
  loading: boolean;
}

const MyFavorite: React.FC<Props> = ({ hotels, setLovedHotels, lovedHotels,loading}) => {
  const { t,i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';
  const favoriteHotels = hotels.filter((hotel) => lovedHotels.includes(hotel.id));
  return (
    <View style={styles.container}>
      <Text style={[styles.header,{ textAlign: isRTL ? 'right' : 'left' }]}>{t("love.title")}</Text>
      <HotelList hotels={favoriteHotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} loading={loading} type={'favorite'}  />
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
