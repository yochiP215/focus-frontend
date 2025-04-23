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
    search, setSearch,onSearch,notFound,
    location,
    address,
    filter, setFilter,
    lovedHotels, setLovedHotels,
    hotels,
    filteredHotels,
    loadMoreHotels,
    loading
    
  } = useUserFeed(user);// קריאה להוק של USERFEED

  return (
    <View style={styles.container}>
      <ProfileImage />
      <View style={styles.view}>
        <Ionicons name="location-sharp" size={24} color="black" />
        
        <Text style={styles.address}>{address || location?.latitude }</Text>
        
        <Text style={styles.address}>{address || location?.longitude}</Text>

      </View>
      <Text style={styles.header}>Hi, {}!{'\n'}What are you looking for?</Text>
      <SearchBar search={search} setSearch={setSearch} onSearch={onSearch} />
      <FilterBar filter={filter} setFilter={setFilter} />
      {notFound && (
        <Text style={{ paddingHorizontal: 15, color: 'red', fontWeight: 'bold', marginBottom: 10 }}>
          Search not found. Showing results for last location.
        </Text>
      )}
      {!notFound && search !== '' && (
        <Text style={{ paddingHorizontal: 15, color: 'gray', fontWeight: '600', marginBottom: 10 }}>
          Showing results for "{search}"
        </Text>
      )}
      <HotelList hotels={filteredHotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} onEndReached={loadMoreHotels} loading={loading} />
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
