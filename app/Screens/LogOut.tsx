import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '@/components/Loader';

interface LogoutScreenProps {}

const LogoutScreen: React.FC<LogoutScreenProps> = () => {
  const router = useRouter();

  useEffect(() => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: () => router.back(),
        },
        {
          text: 'Yes, log out',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              router.replace('/Screens/UserFeed');
            } catch (error) {
              Alert.alert('Error', 'An error occurred during logout.');
              console.error('Logout error:', error);
            }
          },
        },
      ],
      { cancelable: false }
    );
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Logging out...</Text>
      <View style={styles.loadingContainer}>
        <Loader />
        <Text style={styles.message}>Please wait</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  loadingContainer: {
    alignItems: 'center',
  },
  message: {
    fontSize: 18,
    marginTop: 20,
    color: '#777',
  },
});

export default LogoutScreen;