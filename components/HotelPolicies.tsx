/**
 * A component that displays a hotel's policies and rules (e.g., check-in/out times,
 * smoking policy, pet rules).
 * It renders the rules in a vertical list, where each rule consists of an icon and a text description.
 * The entire list is wrapped in a styled frame for visual emphasis.
 *
 * @param {rules[]} rules - An array of rule objects, each containing an `icon` and `text`.
 * @returns A component rendering the list of policies, or null if the `rules` array is empty.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { rules } from '@/types/Hotel'; // Import the data type

interface HotelPoliciesProps {
  rules: rules[];
}

const HotelPolicies: React.FC<HotelPoliciesProps> = ({ rules }) => {
  // Validation: If no rules are provided, do not render the component.
  if (!rules || rules.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Hotel Policies</Text>
      
      {/* The list container, with a white background and border */}
      <View style={styles.policiesListContainer}>
        {/* Loop through each rule in the array and create a list item */}
        {rules.map((policy, index) => (
          <View
            key={index}
            // Add a bottom border separator to all items except the last
            style={[styles.policyItem, index < rules.length - 1 && styles.borderBottom]}
          >
            {/* The policy's icon */}
            <Ionicons name={policy.icon as any} size={22} color="#475467" style={styles.icon} />
            
            {/* Text container */}
            <View style={styles.textContainer}>
              <Text style={styles.policyTitle}>{policy.text}</Text>
            </View>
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
    paddingLeft: 0,
    marginTop: 32,
    marginBottom: 24,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1D2939',
    marginBottom: 16,
    paddingLeft: 25
  },
  // Styles for the policies list container
  policiesListContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAECF0',
  },
  // Styles for a single item in the list
  policyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start', // Align to the top so the icon lines up with the first line of text
    padding: 16,
  },
  // Style that adds a bottom separator line
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  icon: {
    marginRight: 16,
    marginTop: 2, // Slight vertical offset for better alignment with the text
  },
  textContainer: {
    flex: 1, // Allows text to take up available width and wrap if necessary
  },
  policyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#101828',
    marginBottom: 4,
  },
  policyDescription: { // This style exists but is not currently used in the JSX
    fontSize: 14,
    color: '#667085',
    lineHeight: 21,
  },
});

export default HotelPolicies;