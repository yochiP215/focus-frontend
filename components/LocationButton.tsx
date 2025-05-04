import React from 'react';
import { Button, Alert } from 'react-native';
import { requestLocationPermission } from '../utils/locationPermission'

// A dummy function that checks location access permission

const LocationButton = () => {
  const handlePress = async () => {
    const hasPermission = await requestLocationPermission();
    if (hasPermission) {
      Alert.alert('Location Ready', 'You can now access the location.');

    } else {
      Alert.alert('Permission Denied', 'Location access is required.');
    }
  };

  return <Button title="Enable Location" onPress={handlePress} />;
};

export default LocationButton;
