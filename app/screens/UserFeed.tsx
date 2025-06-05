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
import HotelListScreen from '../Screens/HotelListScreen';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import { Picker } from '@react-native-picker/picker';
interface Props {
    user: User;

}

const UserFeed: React.FC<Props> = ({ }) => {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.dir() === 'rtl';
    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
    };
    const user: User = {
        id: 'abc123',
        userName: 'Dani',
        profilePic: "😉",
        country: "israel"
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
        loading,
        setShowHistory, showHistory,
        showError,

    } = useUserFeed(user);// קריאה להוק של USERFEED
    const router = useRouter();

    return (
        <TouchableWithoutFeedback onPress={() => setShowHistory(false)}>
            <ScrollView contentContainerStyle={styles.scrollContainer} >
            <View style={styles.container}>
                <View style={[styles.headerContainer, { flexDirection: isRTL ? 'row' : 'row-reverse' }]}>
                    {/* תמונת פרופיל */}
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
                    <View style={[styles.infoContainer, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
                        <View style={styles.view}>
                            <Ionicons name="location-sharp" size={24} color="black" />
                            <Text style={styles.address}>{address || location?.latitude}</Text>
                            <Text style={styles.address}>{address || location?.longitude}</Text>

                        </View>
                        <Text style={[styles.header, { textAlign: isRTL ? 'right' : 'left' }]}>
                            {t('welcome', { name: user.userName })}
                        </Text>
                    </View>
                </View>

                <SearchBar search={search} setSearch={setSearch} onSearch={onSearch} showHistory={showHistory} setShowHistory={setShowHistory} searchResults={searchResults} />
                {notFound && (
                    <ScreenSearchFailed />
                )}
                {showError &&
                    <ErrorScreen description={"empty search, please enter your search"} />
                }
                <FilterBar filter={filter} setFilter={setFilter} /><HotelList hotels={hotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} loading={loading} type={'all'} />
                {lovedHotels.length > 0 &&
                    <MyFavorite hotels={hotels} lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} loading={loading} />
                }
                <HotelListScreen lovedHotels={lovedHotels} setLovedHotels={setLovedHotels} type={"all"}/>
                <View style={styles.languagePickerContainer}>
                    <Picker selectedValue={i18n.language} onValueChange={changeLanguage} style={styles.languagePicker}>
                        <Picker.Item label="English" value="en" />
                        <Picker.Item label="עברית" value="he" />
                    </Picker>
                </View>
            </View>
            </ScrollView>
        </TouchableWithoutFeedback >
    );
};
const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    profileContainer: {
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    address: { fontSize: 16, marginBottom: 16 },
    view: { flexDirection: 'row' },
    imageWrapper: {
        width: 70,
        height: 70,
        marginHorizontal: 10,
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

    languagePickerContainer: { backgroundColor: '#f0f0f0', borderRadius: 10, paddingHorizontal: 10, marginLeft: 10, height: 30, padding: 5, width: 100 },
    languagePicker: { borderWidth: 0, }
    ,
    headerContainer: {
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },

    infoContainer: {
        flex: 1,
        paddingHorizontal: 10,
        justifyContent: 'center',
    },
    header: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    scrollContainer: {
        flexGrow: 1,
        padding: 16,
    },
});

export default UserFeed;
