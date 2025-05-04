import * as Location from 'expo-location';
import { Alert, Linking } from 'react-native';


export const requestLocationPermission = async (): Promise<boolean> => {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status === 'granted') {
    console.log('✔️ Location permission granted');
    return true;
  } else {
    Alert.alert(
      'Location Permission Required',
      'Location access is needed for this feature. Please enable it in your settings.',
      [
        {
          text: 'Open Settings',
          onPress: () => Linking.openSettings(),
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
    return false;
  }
};
