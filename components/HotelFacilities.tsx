import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Facility } from '@/types/Hotel';

interface HotelFacilitiesProps {
  facilities: Facility[];
}

const HotelFacilities: React.FC<HotelFacilitiesProps> = ({ facilities }) => {
  if (!facilities || facilities.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>What This Place Offers</Text>
      <View style={styles.gridContainer}>
        {facilities.map((facility, index) => (
          <View key={index} style={styles.facilityItem}>
            <Ionicons name={facility.icon} size={28} color="#475467" />
            <Text style={styles.facilityName} numberOfLines={2}>
              {facility.name}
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

export default HotelFacilities;