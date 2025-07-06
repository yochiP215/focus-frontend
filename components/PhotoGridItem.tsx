/**
 * A component representing a single item (an image) within a photo grid.
 * It's responsible for displaying an image from a URL. While loading, it shows
 * a placeholder icon. Once loaded, the image fades in smoothly.
 * The component also has a subtle press-and-release animation.
 * It is wrapped in `React.memo` for performance optimization, preventing
 * re-renders if its props haven't changed.
 *
 * @param {string} item - The URL of the image to display.
 * @param {number} size - The width and height of the square image.
 * @param {() => void} onPress - A function to execute when the image is pressed.
 */
import React, { useState, useMemo } from 'react';
import { View, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PhotoGridItem = ({ item, size, onPress }: { item: string; size: number; onPress: () => void; }) => {
  // State to manage whether the image has loaded.
  const [imageLoaded, setImageLoaded] = useState(false);
  // `useMemo` creates the animated value only once, preventing re-creation on each render.
  const opacity = useMemo(() => new Animated.Value(0), []);

  // Function triggered when the image finishes loading from the network.
  const onLoad = () => {
    setImageLoaded(true); // Update state, which will remove the placeholder.
    // Trigger a smooth fade-in animation.
    Animated.timing(opacity, {
      toValue: 1, // Change opacity from 0 (transparent) to 1 (opaque).
      duration: 400, // Animation duration of 400ms.
      useNativeDriver: true, // Improve performance by running the animation on the UI thread.
    }).start();
  };

  return (
    // `Pressable` is a more advanced component than `TouchableOpacity`, allowing for complex press feedback.
    <Pressable 
      onPress={onPress} 
      // Change the item's scale on press for a visual effect.
      style={({ pressed }) => [styles.gridItem, { transform: [{ scale: pressed ? 0.97 : 1 }] }]}
    >
      <View style={[styles.imageContainer, { width: size, height: size }]}>
        {/* Conditionally render the placeholder only if the image has not yet loaded. */}
        {!imageLoaded && (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={32} color="#cccccc" />
          </View>
        )}
        {/* The animated image component. It's always present but initially transparent. */}
        <Animated.Image
          source={{ uri: item }}
          style={[styles.gridImage, { opacity }]} // Its opacity is controlled by the animated value.
          onLoad={onLoad} // Trigger the function when loading is complete.
        />
      </View>
    </Pressable>
  );
};

// Wrapping the component in `React.memo`.
// This is a performance optimization that causes the component to re-render only if
// one of its props (item, size, onPress) has changed.
// It is very useful in lists and grids with many items.
export default React.memo(PhotoGridItem);

const styles = StyleSheet.create({
  gridItem: {
    marginBottom: 16,
  },
  imageContainer: {
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', // Ensures the image doesn't bleed outside the rounded corners.
  },
  placeholder: {
    position: 'absolute', // Positions the icon over the gray background.
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
});