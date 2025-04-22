import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation, useNavigationContainerRef } from "expo-router";
import { StackNavigationProp } from "@react-navigation/stack";

import SignUp from './SignUp';

const OnboardingScreen: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);


  type RootStackParamList = {
    Onboarding: undefined;
    Auth: undefined;
  };

  type AuthNavigationProp = StackNavigationProp<RootStackParamList, "Auth">;
  const navigation = useNavigation<AuthNavigationProp>();
  const navigationRef = useNavigationContainerRef();
  console.log(navigation);


  const handleNext = () => {
    setCurrentPage(currentPage + 1);
  };



  const handleSignUpNavigation = () => {
    navigation.navigate('Auth');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return (
          <View style={styles.page}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSignUpNavigation}>
              <Text style={styles.skipButtonText}>Skip</Text>
            </TouchableOpacity>
            <Image source={require('../assets/Rate.png')} style={styles.image} />
            <Text style={styles.title}>Rate Hotels</Text>
            <Text style={styles.text}>The text of the first tutorial screen will be written here.</Text>
            <TouchableOpacity style={styles.button} onPress={handleNext}>
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
          </View>
        );
      case 2:
        return (
          <View style={styles.page}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSignUpNavigation}>
              <Text style={styles.skipButtonText}>Skip</Text>
            </TouchableOpacity>
            <Image source={require('../assets/See.png')} style={styles.image} />
            <Text style={styles.title}>See Review</Text>
            <Text style={styles.text}>The text of the second tutorial screen will be written here.</Text>
            <TouchableOpacity style={styles.button} onPress={handleNext}>
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
          </View>
        );
      case 3:
        return (
          <View style={styles.page}>
            <Image source={require('../assets/Travel.png')} style={styles.image} />
            <Text style={styles.title}>Travel Safely</Text>
            <Text style={styles.text}>The text of the third tutorial screen will be written here.</Text>
            <TouchableOpacity style={styles.button} onPress={handleSignUpNavigation}>
              <Text style={styles.buttonText}>Let's Start</Text>
            </TouchableOpacity>
          </View>
        );
      default:
        return null;
    }
  };

  return <View style={styles.container}>{renderPage()}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'white',

  },
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 20,
  },
  image: {
    width: 200,
    height: 300,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#ADD8E6',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginTop: 20,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#00008B',
    fontSize: 16,
  },
  skipButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    padding: 10,
  },
  skipButtonText: {
    color: '#00BFFF',
    fontSize: 16,
  },
});

export default OnboardingScreen;