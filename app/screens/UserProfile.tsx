import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
interface User {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  profileImage: string; // URL לתמונה
}

interface Props {
  user: User;
}

const UserProfile: React.FC<Props> = ({ user }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: user.profileImage }} style={styles.profileImage} />
      <Text style={styles.name}>
        {user.firstName} {user.lastName}
      </Text>
      <Text style={styles.infoLabel}>Email:</Text>
      <Text style={styles.infoText}>{user.email}</Text>
      <Text style={styles.infoLabel}>Address:</Text>
      <Text style={styles.infoText}>{user.address}</Text>
  
    </View>
    
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
  infoText: {
    fontSize: 16,
    color: '#555',
  },
});

export default UserProfile;
