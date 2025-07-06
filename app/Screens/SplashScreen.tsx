/*
 * A SplashScreen component.
 * Displays a splash screen for 4 seconds, then navigates the user based on their status stored in AsyncStorage:
 * - New users are directed to the Onboarding screen.
 * - Returning users are sent directly to the main feed.
 */

import React, { useEffect } from "react";
import { View, StyleSheet, Image } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from 'expo-router';

const SplashScreen = () => {
  // Hook for screen navigation
  const router = useRouter();
  // Path to the splash screen image
  const imageSource = require('../../assets/FocusSplash.png');

  // useEffect runs once when the component mounts
  useEffect(() => {
    // Set a 4-second timer
    const timerSplash = setTimeout(() => {
      // After 4 seconds, check user status and navigate
      checkFirstTimeUser();
      AsyncStorage.setItem("user", "false"); // Set a value in local storage
    }, 4000);

    // Cleanup function: clears the timer if the component unmounts prematurely
    return () => clearTimeout(timerSplash);
  }, []);
  
  /**
   * Checks if this is the user's first time in the app and navigates accordingly.
   */
  const checkFirstTimeUser = async () => {
    try {
      // Read from local storage to check if the user has visited before
      const isFirstTime = await AsyncStorage.getItem("isFirstTimeUser");

      if (isFirstTime === null) {
        // If the user is new, set the flag and navigate to onboarding
        await AsyncStorage.setItem("isFirstTimeUser", "false");
        router.push('/Screens/OnboardingScreen');
      } else {
        // If the user is returning, navigate directly to the feed
        router.push({
          pathname: '/Screens/UserFeed'
        });
      }
    }
    catch (error) {
      console.log("Error reading AsyncStorage: ", error);
    }
  };

  // Render the splash screen UI
  return (
    <View style={styles.container}>
      <Image source={imageSource} style={styles.img} />
    </View>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    width: 350,
    height: 400,
  },
});

export default SplashScreen;