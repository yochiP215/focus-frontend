// -------------------------------------------------------------
// OnboardingScreen (app/Screens/OnboardingScreen.tsx)
// -------------------------------------------------------------
// An initial onboarding screen that guides new users through three introductory pages.
//
// Responsibilities:
// - Displays a three-page tutorial with an image, title, and text.
// - Allows the user to skip the tutorial or navigate between pages ("Next" / "Let's Start").
// - Redirects to the main user feed (`UserFeed`) upon completion or when skipped.
//
// Key Dependencies:
// - React Native, expo-router.
//
// Main State:
// - `currentPage`: Tracks the currently displayed page (1-3).
//
// Core Logic:
// - `handleNext`: Advances to the next page.
// - `handleSignUpNavigation`: Navigates to the main `UserFeed` screen.
// - `renderPage`: Conditionally renders the content for the current page.
// -------------------------------------------------------------

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { User } from '../../types/User';

interface Props {
  user: User;

}

const OnboardingScreen: React.FC = () => {

  const [currentPage, setCurrentPage] = useState(1);
  const router = useRouter();

  /**
   * Advances to the next onboarding page.
   */
  const handleNext = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  /**
   * Navigates to the main user feed.
   */
  const handleSignUpNavigation = () => {
    router.push('/Screens/UserFeed');
  };

  /**
   * Renders the content for the current onboarding page.
   */
  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return (
          <View style={styles.page}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSignUpNavigation}>
              <Text style={styles.skipButtonText}>Skip</Text>
            </TouchableOpacity>
            <Image source={require('../../assets/images/Rate.png')} style={styles.image} />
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
            <Image source={require('../../assets/images/See.png')} style={styles.image} />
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
            <Image source={require('../../assets/images/Travel.png')} style={styles.image} />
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
    backgroundColor: 'white',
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
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  image: {
    width: 200,
    height: 300,
    marginBottom: 20,
    resizeMode: 'contain',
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
    top: 40,
    left: 20,
  },
  skipButtonText: {
    color: '#00BFFF',
    fontSize: 16,
  },
});

export default OnboardingScreen;