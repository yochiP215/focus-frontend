import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { logoutUser } from  '@/api/userService';

const LogoutScreen: React.FC = () => {
  const router = useRouter();
  
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const handleConfirmLogout = async () => {
      setIsLoggingOut(true);
      try {
        await logoutUser();
        router.replace('/Screens/UserFeed'); 
      } catch (error: any) {
        Alert.alert('Error', error.message);
        router.back();
      }
    };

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
          onPress: handleConfirmLogout,
        },
      ],
      { cancelable: false }
    );
  }, []);

  return (
    <View style={styles.container}>
      {isLoggingOut ? (
        <>
          <Text style={styles.title}>Logging out...</Text>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.message}>Please wait</Text>
        </>
      ) : (
        <Text style={styles.title}>Awaiting your confirmation...</Text>
      )}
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
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    marginTop: 20,
    color: '#777',
  },
});

export default LogoutScreen;