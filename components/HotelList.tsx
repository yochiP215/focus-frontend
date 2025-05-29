import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import HotelItemCarusale from './HotelItemCarusale';
import { Hotel } from '../types/Hotel';
import Loader from './Loader';
import ErrorScreen from '@/app/Screens/ErrorScreen';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';

interface Props {
  hotels: Hotel[];
  lovedHotels: string[];
  setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
  loading: boolean;
  keyPrefix?: string;
  type?: string;
}

const HotelList: React.FC<Props> = ({ hotels, setLovedHotels, lovedHotels, loading, keyPrefix, type }) => {
  const [showViewMore, setShowViewMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!hotels || hotels.length === 0) {
      setError('No found results');
    } else {
      setError(null);
    }
  }, [hotels]);

  if (loading) {
    return <Loader />;
  }

  return error ? (
    <ErrorScreen description={error} />
  ) : (
    <View style={styles.container}>
      <FlatList
        data={hotels}
        horizontal
        keyExtractor={(item, index) => `${keyPrefix}-${item.id}-${index}`}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <HotelItemCarusale
            hotel={item}
            lovedHotels={lovedHotels}
            setLovedHotels={setLovedHotels}
            isLoved={lovedHotels.includes(item.id)}
          />
        )}
        onEndReached={() => {
          if (hotels.length >= 10) {
            setShowViewMore(true);
          }
        }}
        onEndReachedThreshold={1} 
        ListFooterComponent={
          showViewMore ? (
            <TouchableOpacity
              onPress={() => {
                router.push({
                  pathname: '/Screens/HotelListScreen',
                  params: { type },
                });
              }}
              style={styles.viewMoreButton}
            >
              <Feather name="arrow-right-circle" size={22} color="black" />
            </TouchableOpacity>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingLeft: 10,
  },
  viewMoreButton: {
    marginHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 80,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignSelf: 'center',
  },
});

export default HotelList;



