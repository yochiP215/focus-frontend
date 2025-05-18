import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const NotFoundScreen = () => {
  const router = useRouter();

  const handleGoHome = () => {
    router.push('../Screens/UserFeed');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.errorCode}>404</Text>
      <Text style={styles.title}>Oops! Page not found</Text>
      <Text style={styles.message}>
        Sorry, the page you're looking for doesn’t exist or has been moved.
      </Text>
      <TouchableOpacity style={styles.backButton} onPress={handleGoHome}>
        <Text style={styles.backButtonText}>← Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcfcfc',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorCode: {
    fontSize: 88,
    fontWeight: '800',
    color: '#e63946',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#222',
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  backButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
  },
  backButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default NotFoundScreen;
