import React, { useState } from 'react';
import { View, Text, Alert, Image, Button, ActivityIndicator, StyleSheet, ScrollView } from 'react-native';
import axios from 'axios';
import * as ImagePicker from 'expo-image-picker';
import * as fileSystem from 'expo-file-system';

const DetectObject: React.FC = () => {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [labels, setLabels] = useState<ImagePrediction[]>([]);
  const [loading, setLoading] = useState(false);


  interface ImagePrediction {
    score: number;
    label: string;
  }

  const pickImage = async () => {
    setLabels([]);
    setImageUri(null);
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1
      });
      if (!result.canceled) {
        setImageUri(result.assets[0].uri);
      }
      console.log(result);

    }
    catch (error) {
      console.error('Error picking Image: ', error);
      Alert.alert('Error', 'Could not pick an image.');
    }
  }

  const analyzImage = async () => {

    if (!imageUri) {
      alert("please select an image first");
      return;
    }
    setLoading(true); // התחל טעינה
    setLabels([]);   // נקה תוצאות קודמות

    try {
      const HUGGING_FACE_API_KEY = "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"; // הטוקן שלך
      const MODEL_ID = "google/vit-base-patch16-224"; // מודל מומלץ לסיווג כללי
      const API_URL = `https://api-inference.huggingface.co/models/${MODEL_ID}`;


      console.log("Using API Key:", HUGGING_FACE_API_KEY);
      console.log("Full Authorization Header:", `Bearer ${HUGGING_FACE_API_KEY}`);


      const response = await fetch(imageUri);
      const imageBlob = await response.blob();

      const apiResponse = await axios.post<ImagePrediction[]>(
        API_URL,
        imageBlob,
        {
          headers: {
            'Authorization': `Bearer ${HUGGING_FACE_API_KEY}`,
            'Content-Type': imageBlob.type || 'image/jpeg',
          },
        }
      );

      setLabels(apiResponse.data);
    }
    catch (error) {
      console.error('Error analyzing image with Hugging Face:', error);
      Alert.alert('API Error', 'Failed to analyze the image. The model might be loading, please try again in a moment.');
    } finally {
      setLoading(false); // הפסק טעינה (גם בהצלחה וגם בכישלון)
    }

  }


  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Image Analyzer</Text>

      <Button title="Pick an Image from Gallery" onPress={pickImage} />

      {imageUri && (
        <Image source={{ uri: imageUri }} style={styles.image} />
      )}

      {imageUri && (
        <Button
          title={loading ? "Analyzing..." : "Analyze Image"}
          onPress={analyzImage}
          disabled={loading}
        />
      )}

      {loading && <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />}

      {labels.length > 0 && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Results:</Text>
          {labels.map((item, index) => (
            <Text key={index} style={styles.resultItem}>
              {item.label} ({(item.score * 100).toFixed(1)}%)
            </Text>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

// 5. עיצוב הקומפוננטה
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    // justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 225,
    marginVertical: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  loader: {
    marginTop: 20,
  },
  resultsContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    width: '100%',
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resultItem: {
    fontSize: 16,
    marginBottom: 5,
  },
});

export default DetectObject;