import React from 'react';
import { Button, Alert } from 'react-native';
import { requestCameraPermission } from '../utils/cameraPermission';

// A dummy function that checks for camera access permission

const CameraButton = () => {
  const handlePress = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert('Camera Ready', 'You can use the camera now');
    } else {
      Alert.alert('Permission Denied', 'Camera cannot be accessed without permission');
    }
  };

  return <Button title="Enable Camera" onPress={handlePress} />;
};

export default CameraButton;