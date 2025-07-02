import React from 'react';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HotelList from '../components/HotelList';
import { Hotel } from '../types/Hotel';
import { useTranslation } from 'react-i18next';
import { useLovedHotels } from '@/hooks/LovedHotelsContext';
import {getHotelsByIds} from '@/services/hotelService'

const MyFavorite: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';
  const { lovedHotels } = useLovedHotels();
  const [favoriteHotels, setFavoriteHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(false);

  // const favoriteHotels = hotels.filter((hotel) => lovedHotels.includes(hotel.id));
   useEffect(() => {
  if (lovedHotels.length === 0) {
    setFavoriteHotels([]);
    return;
  }
  getHotelsByIds(lovedHotels).then(setFavoriteHotels).catch(() => setFavoriteHotels([]));
}, [lovedHotels]);

  if (favoriteHotels.length === 0) {
    return null;
  }
  return (
    <View style={styles.container}>
      <Text style={[styles.header, { textAlign: isRTL ? 'right' : 'left' }]}>{t("love.title")}</Text>
      <HotelList hotels={favoriteHotels} loading={loading} type={'favorite'} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

export default MyFavorite;
