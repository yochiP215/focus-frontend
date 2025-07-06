import { PermissionsAndroid } from 'react-native';

/**
 * Asynchronously requests camera permission on Android devices.
 * This function first checks if the permission has already been granted. If not,
 * it displays the standard Android permission request dialog to the user.
 * 
 * @returns {Promise<boolean>} A promise that resolves to `true` if permission is granted,
 * or `false` if it is denied or an error occurs.
 */
export const requestCameraPermission = async (): Promise<boolean> => {
  // Wrap the logic in a try-catch to handle potential errors.
  try {
    // First, check if camera permission has already been granted.
    const alreadyGranted = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.CAMERA
    );

    // If permission exists, no need to ask again; return true.
    if (alreadyGranted) {
      console.log('Camera permission already granted');
      return true;
    }

    // If not granted, present the permission request dialog.
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        // Define the text to be displayed in the request dialog.
        title: 'Camera Permission',
        message: 'The application requires access to your camera to take pictures.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      }
    );

    // If the user granted the permission.
    if (result === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('Camera permission granted');
      return true;
    }
    
    // If the user denied and checked 'Never ask again'.
    if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      console.warn('The user has permanently blocked camera permission.');
    } else {
      // If the user denied the permission (but not permanently).
      console.log('Camera permission denied.');
    }

    // In any case of denial, return false.
    return false;
  } catch (error) {
    // In case of a technical error during the request process.
    console.error('Error requesting camera permission:', error);
    return false;
  }
};