/**
 * A simple button component designed to demonstrate the location permission request flow.
 * When pressed, it calls the `requestLocationPermission` helper to trigger the
 * native OS permission dialog. It then displays an `Alert` to the user, indicating
 * whether the permission was granted or denied.
 *
 * This component takes no props and is self-contained.
 */
import React from 'react';
import { Button, Alert } from 'react-native';
import { requestLocationPermission } from '../utils/locationPermission'; // Import the helper function for requesting permissions

const LocationButton = () => {
  // This function is triggered when the user presses the button.
  const handlePress = async () => {
    // Call the helper function that handles the permission request.
    // The function returns true if permission was granted, false otherwise.
    const hasPermission = await requestLocationPermission();
    
    // If permission is granted, show a success alert.
    if (hasPermission) {
      Alert.alert('Location Ready', 'You can now access the location.');

    // If permission is denied, show an error alert.
    } else {
      Alert.alert('Permission Denied', 'Location access is required.');
    }
  };

  // Renders the button and links the handlePress function to the onPress event.
  return <Button title="Enable Location" onPress={handlePress} />;
};

export default LocationButton;