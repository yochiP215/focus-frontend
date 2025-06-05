import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { requestCameraPermission } from '../../utils/cameraPermission';
import { useTranslation } from 'react-i18next';

type Props = {
  onImagesSelected?: (uris: string[]) => void;
};

const MAX_IMAGES = 3;

const ImagePickerComponent = ({ onImagesSelected }: Props) => {
  const [images, setImages] = useState<string[]>([]);
const {t} = useTranslation();
  const updateImages = (newImages: string[]) => {
    setImages(newImages);
    onImagesSelected?.(newImages);
  };

  const pickImageFromLibrary = async () => {
    if (images.length >= MAX_IMAGES) {
      Alert.alert('Limit reached', 'You can upload up to 3 images only.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      const newUris = result.assets.map(asset => asset.uri);
      const combined = [...images, ...newUris].slice(0, MAX_IMAGES); 
      updateImages(combined);
    }
  };

  const takePhotoWithCamera = async () => {
    if (images.length >= MAX_IMAGES) {
      Alert.alert('Limit reached', 'You can upload up to 3 images only.');
      return;
    }

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'We need camera access to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const newUri = result.assets[0].uri;
      updateImages([...images, newUri].slice(0, MAX_IMAGES));
    }
  };

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    updateImages(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("addReview.upload_title")}</Text>

      <TouchableOpacity style={styles.button} onPress={pickImageFromLibrary}>
        <Text style={styles.buttonText}>{t("addReview.choose_from_gallery")}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={takePhotoWithCamera}>
        <Text style={styles.buttonText}>{t("addReview.take_a_photo")}</Text>
      </TouchableOpacity>

      <View style={styles.imagesContainer}>
        {images.map((uri, index) => (
          <View key={index} style={styles.imageWrapper}>
            <Image source={{ uri }} style={styles.imagePreview} />
            <TouchableOpacity style={styles.removeButton} onPress={() => removeImage(index)}>
              <Text style={styles.removeButtonText}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  imageWrapper: {
    position: 'relative',
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  removeButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ff3b30',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ImagePickerComponent;
