import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { highlights } from '@/types/Hotel';
import { Ionicons } from '@expo/vector-icons';

interface HotelHighlightsGridProps {
  highlights: highlights[];
}

const HotelHighlightsGrid: React.FC<HotelHighlightsGridProps> = ({ highlights }) => {
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Hotel Highlights</Text>
      <View style={styles.gridContainer}>
        {highlights.map((highlight, index) => (
          <View key={index} style={styles.facilityItem}>
            <Ionicons name={highlight.icon as any} size={28} color="#475467" />
            <Text style={styles.facilityName} numberOfLines={2}>
              {highlight.text}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 40,
    marginBottom: 16,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1D2939',
    marginBottom: 24,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  facilityItem: {
    width: '33.33%',
    alignItems: 'center',
    marginBottom: 28,
    paddingHorizontal: 8,
  },
  facilityName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475467',
    textAlign: 'center',
    marginTop: 10,
    height: 40,
  },
});

export default HotelHighlightsGrid;