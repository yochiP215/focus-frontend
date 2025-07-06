// -------------------------------------------------------------
// DeleteAccountScreen (app/Screens/DeleteAccountScreen.tsx)
// -------------------------------------------------------------
// A screen for permanent user account deletion.
//
// Responsibilities:
// - Warns the user about the permanent nature of the action.
// - Requires final confirmation via a modal.
// - Triggers the deletion process via the userService.
//
// Key Dependencies:
// - React Native, expo-router, Ionicons, userService (deleteUserAccount, logoutUser).
//
// Main State:
// - `isConfirmationVisible`: Toggles the confirmation modal.
// - `isDeleting`: Tracks the loading state of the deletion process.
//
// Core Logic:
// - The "Delete My Account" button opens a confirmation modal.
// - On final confirmation, calls `deleteUserAccount`, then `logoutUser`.
// - Displays a success or error alert and navigates the user away.
// -------------------------------------------------------------

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { deleteUserAccount, logoutUser } from '@/api/userService'; 

/**
 * A screen that allows a user to permanently delete their account,
 * including data from Firebase and the backend server.
 */
const DeleteAccountScreen: React.FC = () => {
  const router = useRouter();
  const [isConfirmationVisible, setIsConfirmationVisible] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  /**
   * Handles the final account deletion process.
   * Calls the `deleteUserAccount` and `logoutUser` services,
   * displays a success/error alert, and navigates away.
   */
  const handleConfirmDelete = async () => {
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      await deleteUserAccount();
      await logoutUser();

      setIsConfirmationVisible(false);
      Alert.alert('Success', 'Your account has been permanently deleted.');
      router.replace('/Screens/UserFeed');

    } catch (error: any) {
      console.error('Error during account deletion process:', error);
      Alert.alert('Deletion Failed', error.message);
      setIsConfirmationVisible(false);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </Pressable>
      <Text style={styles.title}>Delete Account</Text>
      <Text style={styles.warningText}>Are you sure you want to delete your account?</Text>
      <Text style={styles.warningText}>This action is permanent and cannot be undone.</Text>

      <Pressable style={styles.deleteButton} onPress={() => setIsConfirmationVisible(true)}>
        <Text style={styles.deleteButtonText}>Delete My Account</Text>
      </Pressable>

      <Modal
        visible={isConfirmationVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsConfirmationVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Confirm Deletion</Text>
            <Text style={styles.modalMessage}>Are you absolutely sure? All your data will be permanently lost.</Text>
            <View style={styles.modalButtons}>
              <Pressable style={styles.modalCancelButton} onPress={() => setIsConfirmationVisible(false)} disabled={isDeleting}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.modalConfirmButton, isDeleting && styles.disabledButton]} onPress={handleConfirmDelete} disabled={isDeleting}>
                {isDeleting ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.modalConfirmText}>Delete</Text>
                )}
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
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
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
    lineHeight: 22,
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
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 15,
    width: '85%',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  modalMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalCancelButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    borderRadius: 8,
    width: '48%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  modalCancelText: {
    fontSize: 16,
    color: '#555',
    fontWeight: '600',
  },
  modalConfirmButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 12,
    borderRadius: 8,
    width: '48%',
    alignItems: 'center',
  },
  modalConfirmText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#a52834',
  },
});

export default DeleteAccountScreen;