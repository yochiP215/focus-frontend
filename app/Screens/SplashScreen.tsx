import React, { useEffect } from "react";
import { View, StyleSheet, Image } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from 'expo-router';

const SplashScreen = () => {
  const router = useRouter();
  const imageSource = require('../../assets/FocusSplash.png');

  useEffect(() => {
    const timerSplash = setTimeout(() => {
      checkFirstTimeUser();
      AsyncStorage.setItem("user", "false");
    }, 4000);
    return () => clearTimeout(timerSplash);
  }, []);
  
  const checkFirstTimeUser = async () => {
    try {
      const isFirstTime = await AsyncStorage.getItem("isFirstTimeUser");
      if (isFirstTime === null) {
        await AsyncStorage.setItem("isFirstTimeUser", "false");
        router.push('/Screens/OnboardingScreen');
      } else {
        router.push({
          pathname: '/Screens/UserFeed',
          params: { id: '123', userName: 'dan' },
        });
      }
    }
    catch (error) {
      console.log("Error reading AsyncStorage: ", error);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={imageSource} style={styles.img} />
    </View>
  );
};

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