import React, { useEffect } from "react";
import { View, StyleSheet, Image } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StackNavigationProp } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";

const SplashScreen = () => {
  type RootStackParamList = {
    OnboardingScreen: undefined;
    SignUp: undefined;

  };

  type AuthNavigationProp = StackNavigationProp<RootStackParamList, "OnboardingScreen">;

  const navigation = useNavigation<AuthNavigationProp>();
  const imageSource = require('../assets/FocusSplash.png');

  useEffect(() => {
    const timerSplash = setTimeout(() => {
      checkFirstTimeUser();
    }, 4000);

    return () => clearTimeout(timerSplash);
  }, []);

  const checkFirstTimeUser = async () => {
    try {
      const isFirstTime = await AsyncStorage.getItem("isFirstTimeUser");
      if (isFirstTime === null) {
        await AsyncStorage.setItem("isFirstTimeUser", "false");
        navigation.navigate("OnboardingScreen");
      } else {
        navigation.navigate("SignUp");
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