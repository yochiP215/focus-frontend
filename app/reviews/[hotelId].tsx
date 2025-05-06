// app/reviews/[hotelId].tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

const HotelDetailsScreen = () => {
  const { hotelId } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hotel Details</Text>
      <Text style={styles.text}>Hotel ID: {hotelId}</Text>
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
