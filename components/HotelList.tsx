//גרסא מסודרת 
import React from 'react';
import { View, FlatList, StyleSheet,ActivityIndicator } from 'react-native';
import HotelItem from './HotelItem';
import {Hotel} from '../types/Hotel';
import HotelItemCarusale from './HotelItemCarusale';
import { useDataLoader } from '../hooks/useDataLoader';
import Loader from './Loader';
import { useState, useEffect } from 'react';
import ErrorScreen from '@/app/Screens/ErrorScreen';
  
interface Props {
  hotels: Hotel[];
  lovedHotels: string[];
  setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
  onEndReached: () => void;
  loading: boolean;
  keyPrefix?: string;
  // userId: string;
}


const HotelList: React.FC<Props> = ({ hotels, setLovedHotels, lovedHotels,onEndReached,loading ,keyPrefix }) => {
  useEffect(() => {
    if (!hotels || hotels.length === 0) {
      setError('No found results');
    } else {
      setError(null);
    }
  }, [hotels]);
  const [error, setError] = useState<string | null>(null);
  
  if (loading) {
    return (
        <Loader />
    );
  }
  return error ? (
    <ErrorScreen description={error}/>
  ) : (
    <View style={styles.container}>
      <FlatList
        data={hotels}
        horizontal
        // keyExtractor={(item) => item.id}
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
        onEndReached={onEndReached}
        onEndReachedThreshold={0.3}
      />
    </View>
  );
}  ;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    paddingLeft: 10,
  },
 
});

export default HotelList;



