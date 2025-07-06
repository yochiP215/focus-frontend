/**
 * A component that displays a hotel's key features or "Highlights."
 * It presents a list of main advantages (e.g., "Pool," "Free Parking") in a multi-column grid.
 * Each item in the grid consists of an icon and a short text label.
 *
 * @param {highlights[]} highlights - An array of highlight objects, each containing an `icon` and `text`.
 * @returns A component rendering the grid of highlights, or null if the `highlights` array is empty.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { highlights } from '@/types/Hotel'; // Import the data type
import { Ionicons } from '@expo/vector-icons'; // Import the icon library

interface HotelHighlightsGridProps {
  highlights: highlights[];
}

const HotelHighlightsGrid: React.FC<HotelHighlightsGridProps> = ({ highlights }) => {
  // Validation: If no data is provided, do not render the component.
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Hotel Highlights</Text>
      
      {/* Grid wrapper to arrange items in rows and columns */}
      <View style={styles.gridContainer}>
        {/* Loop over each highlight to create a grid item */}
        {highlights.map((highlight, index) => (
          <View key={index} style={styles.facilityItem}>
            {/* The highlight's icon */}
            <Ionicons name={highlight.icon as any} size={28} color="#475467" />
            
            {/* The highlight's text, limited to two lines */}
            <Text style={styles.facilityName} numberOfLines={2}>
              {highlight.text}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

// Styles for the component.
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
  // Grid settings: arrange items left-to-right, wrapping to new lines as needed.
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start', // Start arrangement from the left
  },
  // Each grid item: takes up one-third of the width, creating a 3-column layout.
  facilityItem: {
    width: '33.33%', 
    alignItems: 'center', // Center the content (icon and text)
    marginBottom: 28,
    paddingHorizontal: 8,
  },
  facilityName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475467',
    textAlign: 'center', // Center the text
    marginTop: 10,
    height: 40, // Fixed height to align all items, even with single-line text.
  },
});

export default HotelHighlightsGrid;