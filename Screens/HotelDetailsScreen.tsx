import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp } from '@react-navigation/native';

type RootStackParamList = {
  HotelDetailsScreen: { hotelId: string };
};

type HotelDetailsScreenRouteProp = RouteProp<RootStackParamList, 'HotelDetailsScreen'>;

interface Props {
  route: HotelDetailsScreenRouteProp;
}

const HotelDetailsScreen: React.FC<Props> = ({ route }) => {
  const { hotelId } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hotel Details</Text>
      <Text style={styles.text}>Hotel ID: {hotelId}</Text>
      <br />
      This is a temporary component for displaying hotel details.
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  text: {
    fontSize: 18,
  },
});

export default HotelDetailsScreen;
