import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from "@expo/vector-icons";
import ProfileImage from '../components/ProfileImage';
import MyFavorite from '../components/MyFavorite';
import SearchBar from '../components/SearchBar';
import HotelList from '../components/HotelList';
import FilterBar from '../components/FilterBar';
import { useUserFeed } from '../hooks/useUserFeed';

interface User {
  id: string;
}

interface Props {
  user: User;
}

const UserFeed: React.FC<Props> = ({ user }) => {
  const {
    search, setSearch,
    location,
    address,
    filter, setFilter,
    lovedHotels, setLovedHotels,
    hotels,
    filteredHotels
  } = useUserFeed(user);//📌 קריאה להוק של USERFEED

  return (
    <View style={styles.container}>
      <ProfileImage />
      <View style={styles.view}>
        <Ionicons name="location-sharp" size={24} color="black" />
        <Text style={styles.address}>{address || 'Loading location...'}</Text>
      </View>
      <Text style={styles.header}>Hi, {}!{'\n'}What are you looking for?</Text>
      <SearchBar search={search} setSearch={setSearch} />
      <FilterBar filter={filter} setFilter={setFilter} />
      <HotelList hotels={filteredHotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} />
      <MyFavorite hotels={hotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 18, marginBottom: 16, fontWeight: 'bold' },
  address: { fontSize: 16, marginBottom: 16 },
  view: { flexDirection: 'row' }
});

export default UserFeed;
