import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, LayoutAnimation, UIManager } from 'react-native';

if (UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface HotelDescriptionProps {
  description: string;
}

const HotelDescription: React.FC<HotelDescriptionProps> = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const MAX_CHARS = 180; 

  if (!description) {
    return null;
  }
  
  const needsTruncation = description.length > MAX_CHARS;

  const toggleExpansion = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(!isExpanded);
  };
  
  const displayedText = needsTruncation && !isExpanded 
    ? `${description.substring(0, MAX_CHARS)}...` 
    : description;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About This Hotel</Text>
      <Text style={styles.descriptionText}>{displayedText}</Text>
      {needsTruncation && (
        <TouchableOpacity onPress={toggleExpansion}>
          <Text style={styles.toggleButtonText}>
            {isExpanded ? 'Show Less' : 'Read More'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1D2939',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 16,
    color: '#667085',
    lineHeight: 26,
    textAlign: 'left',
  },
  toggleButtonText: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 8,
  },
});

export default HotelDescription;