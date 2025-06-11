import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
interface ErrorScreenProps {
  description?: string;
  isError: boolean;
  buttonText?: string;
}

const ErrorScreen: React.FC<ErrorScreenProps> = ({
  description,
  isError,
  buttonText,
}) => {
  return (
    <View style={styles.container}>
      {isError&& (
        <View>
      <Feather name="alert-triangle" size={30} color="#e74c3c" />
      <Text style={styles.title}>error</Text>
        </View>
      )}
      {description && <Text style={styles.description}>{description}</Text>}
    </View>
  );
};

export default ErrorScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    
  },
  image: {
    // width: 100,
    // height: 150,
    marginBottom: 24,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#0080ff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
