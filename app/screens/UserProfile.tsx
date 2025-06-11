import React from 'react';
import { View, Text, StyleSheet, Image,TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { User } from '../../types/User';

interface Props {
  user: User;
}

const UserProfile: React.FC<Props> = ({ user }) => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Image source={{ uri: user.profile_picture }} style={styles.profileImage} />
      <Text style={styles.name}>
        {user.first_name}
      </Text>
      <Text style={styles.infoLabel}>Email:</Text>
      <Text style={styles.infoText}>{user.email}</Text>
      <Text style={styles.infoLabel}>Address:</Text>
      <Text style={styles.infoText}>{user.address}</Text>
      {/* <TouchableOpacity
                    onPress={() => {
                        router.push({
                            pathname: '../Screens/LovedHotels',
                            params: {
                                hotels: JSON.stringify(hotels),
                                lovedHotels: JSON.stringify(lovedHotels),
                            },
                        });
                    }}
                >
                    <Ionicons name="heart" size={20} color="red" />
                </TouchableOpacity> */}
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
