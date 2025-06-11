import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HotelList from '../components/HotelList';
import {Hotel} from '../types/Hotel';
import { useTranslation } from 'react-i18next';
import { useLovedHotels } from '@/hooks/LovedHotelsContext';

interface Props {
  hotels: Hotel[];
  lovedHotels: string[];
  loading: boolean;
}

const MyFavorite: React.FC<Props> = ({ hotels,loading,lovedHotels}) => {
  const { t,i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';
  const favoriteHotels = hotels.filter((hotel) => lovedHotels.includes(hotel.id));
  if (favoriteHotels.length === 0) {
    return null; // או החזרי View עם הודעה אם תרצי
  }
  return (
    <View style={styles.container}>
      <Text style={[styles.header,{ textAlign: isRTL ? 'right' : 'left' }]}>{t("love.title")}</Text>
      <HotelList hotels={favoriteHotels}  loading={loading} type={'favorite'}  />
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
