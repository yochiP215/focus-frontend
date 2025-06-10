import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

interface SettingsScreenProps {}

const SettingsScreen: React.FC<SettingsScreenProps> = () => {
  const router = useRouter();
  const { t } = useTranslation();

  const handleChangePassword = () => {
    router.push('/Screens/ChangePasswordScreen');
  };

  const handleDeleteAccount = () => {
    router.push('../../Screens/DeleteAccountScreen');
  };

  const handleLogout = () => {
    router.replace('../../Screens/LogOut');
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </Pressable>

      <Text style={styles.title}>{t("User Settings")}</Text>

      <Pressable style={styles.button} onPress={handleChangePassword}>
        <Text style={styles.buttonText}>{t("Change Password")}</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={handleDeleteAccount}>
        <Text style={styles.buttonText}>{t("Delete Account")}</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>{t("Logout")}</Text>
      </Pressable>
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
    marginBottom: 40,
    color: '#333',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#f7f7f7',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#333',
  },
});

export default SettingsScreen;