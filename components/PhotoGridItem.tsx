import React, { useState, useMemo } from 'react';
import { View, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PhotoGridItem = ({ item, size, onPress }: { item: string; size: number; onPress: () => void; }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const opacity = useMemo(() => new Animated.Value(0), []);

  const onLoad = () => {
    setImageLoaded(true);
    Animated.timing(opacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.gridItem, { transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
      <View style={[styles.imageContainer, { width: size, height: size }]}>
        {!imageLoaded && (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={32} color="#cccccc" />
          </View>
        )}
        <Animated.Image
          source={{ uri: item }}
          style={[styles.gridImage, { opacity }]}
          onLoad={onLoad}
        />
      </View>
    </Pressable>
  );
};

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
    overflow: 'hidden',
  },
  placeholder: {
    position: 'absolute',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
});