import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Keyboard, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { Ionicons } from "@expo/vector-icons";
// import ProfileImage from '../components/ProfileImage';
import MyFavorite from '../../components/MyFavorite';
import SearchBar from '../../components/SearchBar';
import HotelList from '../../components/HotelList';
import FilterBar from '../../components/FilterBar';
import { useUserFeed } from '../../hooks/useUserFeed';
import { useRouter } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { User } from '../../types/User';
import { Hotel } from '../../types/Hotel';
import ErrorScreen from './ErrorScreen'
import ScreenSearchFailed from '../Screens/ScreenSearchFailed';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDataLoader } from '../../hooks/useDataLoader';
import Loader from '../../components/Loader';
import HotelListScreen from './HotelListScreen';


interface Props {
    user: User;

}

const UserFeed: React.FC<Props> = ({ }) => {
    const user: User = {
        id: 'abc123',
        userName: 'Dani',
        profilePic:"😉",
        country:"israel"
    };
    console.log('UserFeed Rendered');
    const {
        search, setSearch, onSearch, notFound,
        location,
        address,
        filter, setFilter,
        lovedHotels, setLovedHotels,
        hotels,
        searchResults,
        // filteredHotels,
        loadMoreHotels,
        loading,
        setShowHistory, showHistory,
        showError,

    } = useUserFeed(user);// קריאה להוק של USERFEED
    const router = useRouter();

    return (
        <TouchableWithoutFeedback onPress={() => setShowHistory(false)}>
            <ScrollView contentContainerStyle={styles.scrollContainer} >
                <View style={styles.imageWrapper}>
                    <TouchableOpacity style={{ width: 70, height: 70 }} onPress={() =>
                        router.push(`../Screens/UpdateDetails`)
                    }>
                        <Image source={require('../../assets/images/profil4.jpg')} style={styles.image} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.plusButton}
                        onPress={async () => {
                            const user = await AsyncStorage.getItem("user");
                            if (user === "false" || user === null) {
                                router.push(`../Screens/Auth`);
                            } else {
                                router.push(`../Screens/AddReview`);
                            }
                        }}
                    >

                        <Ionicons name="add" size={20} color="white" />
                    </TouchableOpacity>
                </View>
                <View style={styles.view}>
                    <Ionicons name="location-sharp" size={24} color="black" />
                    <Text style={styles.address}>{address || location?.latitude}</Text>
                    <Text style={styles.address}>{address || location?.longitude}</Text>
                </View>
                <Text style={styles.header}>Hi, {user.userName}!{'\n'}What are you looking for?</Text>
                <SearchBar search={search} setSearch={setSearch} onSearch={onSearch} showHistory={showHistory} setShowHistory={setShowHistory} searchResults={searchResults} />
                {notFound && (
                    <ScreenSearchFailed />
                )}
                {showError &&
                    <ErrorScreen description={"empty search, please enter your search"} />
                }
                <FilterBar filter={filter} setFilter={setFilter} />

                <HotelList hotels={hotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} onEndReached={loadMoreHotels} loading={loading} />
                {lovedHotels.length > 0 &&
                    <MyFavorite hotels={hotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} onEndReached={loadMoreHotels} loading={loading} />
                }
                <TouchableOpacity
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
                </TouchableOpacity>
                <HotelListScreen lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} />
            </ScrollView>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,

    },
    scrollContainer: {
        flexGrow: 1,
        padding: 16,
    },
    header: { fontSize: 18, marginBottom: 16, fontWeight: 'bold' },
    address: { fontSize: 16, marginBottom: 16 },
    view: { flexDirection: 'row' }
    , imageWrapper: {
        position: "absolute",
        top: 20,
        right: 20,
        width: 70,
        height: 70,
        zIndex: 999,
    },
    image: {
        width: "100%",
        height: "100%",
        borderRadius: 80,

    },
    plusButton: {
        position: "absolute",
        bottom: 0,
        right: 0,
        backgroundColor: "#007AFF",
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 0,
        borderColor: "transparent",
    },

});

export default UserFeed;
