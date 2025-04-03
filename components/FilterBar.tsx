import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface FilterBarProps {
  filter: string;
  setFilter: (filter: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ setFilter, filter }) => {
  const filters = [
    { label: "Best Reviews", value: "bestReviews" },
    { label: "Popular", value: "popular" },
    { label: "Near", value: "nearby" },
  ];

  

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        {filters.map(({ label, value }) => (
          <TouchableOpacity key={value} onPress={() => setFilter(value)}>
            <Text
              style={[
                styles.allButtonText,
                filter === value && styles.activeButtonText,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  filterContainer: {
    flexDirection: 'row', 
    gap: 20, 
  },
  allButtonText: {
    fontSize: 16,
    color: 'gray',
  },
  activeButtonText: {
    color: 'blue', 
    fontWeight: 'bold', 
  },
});

export default FilterBar;
