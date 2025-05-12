//גרסא מסודרת 
import React from 'react';
import { View, FlatList, StyleSheet,ActivityIndicator } from 'react-native';
import HotelItem from './HotelItem';
import {Hotel} from '../types/Hotel';
import HotelItemCarusale from './HotelItemCarusale';
import { useDataLoader } from '../hooks/useDataLoader';
import Loader from './Loader';

  
interface Props {
  hotels: Hotel[];
  lovedHotels: string[];
  setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
  onEndReached: () => void;
  loading: boolean;
  // userId: string;
}

const HotelList: React.FC<Props> = ({ hotels, setLovedHotels, lovedHotels,onEndReached,loading  }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={hotels}
        horizontal
        keyExtractor={item => item.id}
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
        ListFooterComponent={
          loading ? (
            <Loader />
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    paddingLeft: 10,
  },
  loader: {
    marginHorizontal: 16,
  },
});

export default HotelList;



