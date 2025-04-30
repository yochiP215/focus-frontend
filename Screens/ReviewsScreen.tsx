import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useDataLoader } from '../hooks/useDataLoader';
import Loader from '../components/Loader';

// A dummy function that returns reviews after 2 seconds.
//  The function is temporary for a dummy server.

const loadReviews = async (): Promise<string[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(['criticism 1', 'criticism 2', 'criticism 3']);
    }, 2000);
  });
};

const ReviewsScreen = () => {
  const { data: reviews, loading, error } = useDataLoader(loadReviews);

  if (loading) return <Loader />;
  if (error) return <Text style={styles.error}>Loading error </Text>;

  return (
    <FlatList
      data={reviews}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => <Text style={styles.review}>{item}</Text>}
      contentContainerStyle={styles.container}
    />
  );
};

export default ReviewsScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  review: {
    fontSize: 18,
    marginBottom: 12,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
});
