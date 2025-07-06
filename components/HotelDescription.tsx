/**
 * A component that displays a hotel's description, elegantly handling long text.
 * It initially shows a truncated portion of the text with a "Read More" button.
 * Clicking this button smoothly animates the expansion to reveal the full text.
 * A "Show Less" button then appears to collapse it again.
 *
 * @param {string} description The full text of the hotel's description.
 * @returns A component that displays the description, or null if no description is provided.
 */
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, LayoutAnimation, UIManager } from 'react-native';

// This line is necessary to enable LayoutAnimation on Android.
if (UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Define the component's props interface.
interface HotelDescriptionProps {
  description: string;
}

const HotelDescription: React.FC<HotelDescriptionProps> = ({ description }) => {
  // State to track whether the description is expanded (true) or collapsed (false).
  const [isExpanded, setIsExpanded] = useState(false);
  
  // The maximum number of characters to show when the text is collapsed.
  const MAX_CHARS = 180; 

  // If no description is provided, render nothing.
  if (!description) {
    return null;
  }
  
  // Check if the description is long enough to require truncation.
  const needsTruncation = description.length > MAX_CHARS;

  // Toggles the expansion state when the button is pressed.
  const toggleExpansion = () => {
    // Animate the layout changes for the next render.
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    // Invert the isExpanded state.
    setIsExpanded(!isExpanded);
  };
  
  // Determine the text to display: truncated or full.
  // If truncation is needed and the view isn't expanded, show the shortened version.
  // Otherwise, show the full text.
  const displayedText = needsTruncation && !isExpanded 
    ? `${description.substring(0, MAX_CHARS)}...` 
    : description;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About This Hotel</Text>
      <Text style={styles.descriptionText}>{displayedText}</Text>
      
      {/* Conditionally render the toggle button only if the description is long. */}
      {needsTruncation && (
        <TouchableOpacity onPress={toggleExpansion}>
          <Text style={styles.toggleButtonText}>
            {/* The button text changes based on the expansion state. */}
            {isExpanded ? 'Show Less' : 'Read More'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// Styles for the component.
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