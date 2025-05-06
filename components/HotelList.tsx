//גרסא מסודרת 
import React from 'react';
import { View, FlatList, StyleSheet,ActivityIndicator } from 'react-native';
import HotelItem from './HotelItem';
// import Hotel from 'types/hotel';
interface Hotel {
    id: string;
    name: string;
    city: string;
    pictures: string[];
    averageRating: number;
    popularityScore: number;
    location: {
        latitude: number;
        longitude: number;
    };
  }
  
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
          <HotelItem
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
            <ActivityIndicator size="small" color="#888" style={styles.loader} />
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



