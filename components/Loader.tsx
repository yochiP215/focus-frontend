/**
 * A simple, reusable loading component (Loader/Spinner).
 * It displays a rotating circle as a visual indicator while the app
 * performs a background task, such as fetching data from a network.
 * The animation runs in an infinite loop and is automatically stopped
 * when the component is unmounted.
 *
 * This component takes no props and is entirely self-contained.
 * @returns A visual component that displays a centered, rotating circle.
 */
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View, StyleSheet } from 'react-native';

const Loader = () => {
  // useRef holds the animation value, preventing it from being
  // recreated on each component render.
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // useEffect starts the animation when the component mounts.
  useEffect(() => {
    // Create an infinitely looping animation.
    const rotate = Animated.loop(
      // Animated.timing defines the animation's properties over time.
      Animated.timing(rotateAnim, {
        toValue: 1, // The final value of the animation (from 0 to 1).
        duration: 1000, // The animation duration in ms (1 second).
        easing: Easing.linear, // The animation's pace - constant, not accelerating.
        useNativeDriver: true, // Essential for performance! Runs animation on the UI thread.
      })
    );
    
    // Start the animation.
    rotate.start();

    // Cleanup function: when the component unmounts, the animation stops.
    // This prevents memory leaks.
    return () => rotate.stop();
  }, [rotateAnim]); // The empty dependency array ensures this effect runs only once.

  // Interpolation: "translates" the animation value (which goes from 0 to 1)
  // into rotation degree values (from '0deg' to '360deg').
  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    // Container that centers the Loader.
    <View style={styles.container}>
      {/* 
        This is the element that actually rotates.
        It receives the base loader style, and its `transform` is linked to the animated value.
      */}
      <Animated.View style={[styles.loader, { transform: [{ rotate: rotateInterpolate }] }]} />
    </View>
  );
};

export default Loader;

// Styles for the component.
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1, // Takes up the full screen height to perfectly center the loader.
  },
  loader: {
    width: 40,
    height: 40,
    borderWidth: 4,
    borderColor: '#ccc', // The color for most of the border.
    borderTopColor: '#2196F3', // A different color for the top portion, creating the visible spinning effect.
    borderRadius: 20, // Turns the square into a perfect circle.
  },
});