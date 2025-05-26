import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Modal, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth } from 'firebase/auth'; // Firebase auth import

interface DeleteAccountScreenProps { }

const DeleteAccountScreen: React.FC<DeleteAccountScreenProps> = () => {
  const router = useRouter();
  const [isConfirmationVisible, setIsConfirmationVisible] = useState<boolean>(false);
  const [uid, setUid] = useState<string | null>(null);

  useEffect(() => {
    const loadUid = async () => {
      const auth = getAuth();
      const user = auth.currentUser;
      if (user) {
        setUid(user.uid); // Get the UID from Firebase auth
      } else {
        Alert.alert('Error', 'User is not authenticated.');
      }
    };

    loadUid();
  }, []);

  const handleGoBack = () => {
    router.back();
  };

  const showConfirmationDialog = () => {
    setIsConfirmationVisible(true);
  };

  const handleCancelDelete = () => {
    setIsConfirmationVisible(false);
  };

  const handleConfirmDelete = async () => {
    if (!uid) {
      Alert.alert('Error', 'Please try again later.');
      return;
    }

    try {
      const response = await fetch('/api/user/deleteUser', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${uid}`, // Use UID as the Bearer token
        },
      });

      if (response.ok) {
        console.log('Account deleted successfully!');
        setIsConfirmationVisible(false);
        await AsyncStorage.clear();
        router.replace('/Screens/UserFeed');
        Alert.alert('Success', 'Your account has been deleted successfully.');
      } else {
        const errorData = await response.json();
        console.error('Error deleting account:', errorData);
        Alert.alert('Error', `An error occurred while deleting your account: ${errorData?.message || 'Please try again later.'}`);
      }
    } catch (error) {
      console.error('Error communicating with the server:', error);
      Alert.alert('Error', 'An error occurred while communicating with the server. Please check your internet connection.');
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={handleGoBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </Pressable>
      <Text style={styles.title}>Delete Account</Text>
      <Text style={styles.warningText}>Are you sure you want to delete your account?</Text>
      <Text style={styles.warningText}>This action cannot be undone.</Text>

      <Pressable style={styles.deleteButton} onPress={showConfirmationDialog}>
        <Text style={styles.deleteButtonText}>Delete My Account</Text>
      </Pressable>

      <Modal
        visible={isConfirmationVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Confirm Delete</Text>
            <Text style={styles.modalMessage}>Are you absolutely sure you want to delete your account?</Text>
            <View style={styles.modalButtons}>
              <Pressable style={styles.modalCancelButton} onPress={handleCancelDelete}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.modalConfirmButton} onPress={handleConfirmDelete}>
                <Text style={styles.modalConfirmText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  backButton: {
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  warningText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginBottom: 15,
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  modalMessage: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  modalCancelButton: {
    backgroundColor: '#f7f7f7',
    padding: 10,
    borderRadius: 8,
    width: '40%',
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 16,
    color: '#777',
  },
  modalConfirmButton: {
    backgroundColor: '#dc3545',
    padding: 10,
    borderRadius: 8,
    width: '40%',
    alignItems: 'center',
  },
  modalConfirmText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default DeleteAccountScreen;
