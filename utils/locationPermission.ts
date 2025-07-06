import * as Location from 'expo-location';
import { Alert, Linking } from 'react-native';

/**
 * Asynchronously requests device location permission using `expo-location`.
 * If the user denies permission, it presents an `Alert` that offers to open
 * the device settings to enable the permission manually.
 *
 * @returns {Promise<boolean>} A promise that resolves to `true` if permission is granted, or `false` if denied.
 */
export const requestLocationPermission = async (): Promise<boolean> => {
  // Request foreground location permissions.
  const { status } = await Location.requestForegroundPermissionsAsync();

  // If the user granted the permission.
  if (status === 'granted') {
    console.log('Location permission granted');
    return true;
  } else {
    // If permission was denied, show an alert to the user.
    Alert.alert(
      'Location Permission Required', // Alert title
      'Location access is needed for this feature. Please enable it in your settings.', // Alert message
      [
        {
          // A button that allows the user to go directly to the app's settings.
          text: 'Open Settings',
          onPress: () => Linking.openSettings(),
        },
        { text: 'Cancel', style: 'cancel' }, // Standard cancel button.
      ]
    );
    // Return false as permission was not granted.
    return false;
  }
};