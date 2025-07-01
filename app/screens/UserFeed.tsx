import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Keyboard, TouchableWithoutFeedback, ScrollView, Alert } from 'react-native';
import { Ionicons } from "@expo/vector-icons";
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
import app from '../firebase/firebase'
import { getAuth, sendEmailVerification } from 'firebase/auth';
import { getUser } from '../../api/AuthService';
import { useLovedHotels } from '@/hooks/LovedHotelsContext';
import { Modal } from 'react-native';
const UserFeed: React.FC = ({ }) => {
    const { t, i18n } = useTranslation();
    const { lovedHotels } = useLovedHotels();
    const isRTL = i18n.dir() === 'rtl';
    const [showLanguageModal, setShowLanguageModal] = useState(false);
    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
    };
    const auth = getAuth(app);
    const user = auth.currentUser;
    const uid = user?.uid || '';
    const [userData, setUserData] = useState<User | null>(null);
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const user = await getUser(uid);
                if (user) {
                    setUserData(user);
                    console.log('User data loaded:', user);
                } else {
                    console.log('No user data found in AsyncStorage');
                }
            } catch (error) {
                console.error('Error loading user data from AsyncStorage:', error);
            }
        };
        fetchUserData();
    }, [uid]);



    const {
        search, setSearch, onSearch, notFound,
        location,
        address,
        filter, setFilter,
        hotels,
        searchResults,
        loading,
        setShowHistory, showHistory,
        showError,
    } = useUserFeed(uid);// קריאה להוק של USERFEED
    const router = useRouter();

    return (
        <TouchableWithoutFeedback onPress={() => setShowHistory(false)}>
            <ScrollView contentContainerStyle={styles.scrollContainer} >
                <View style={styles.container}>
                    <View style={[styles.headerContainer, { flexDirection: isRTL ? 'row' : 'row-reverse' }]}>

                        <View style={styles.imageWrapper}>
                            <TouchableOpacity style={{ width: 70, height: 70 }} onPress={() => {
                                {
                                    user ?
                                        router.push(`../Screens/UpdateDetails`)
                                        :
                                        router.push(`../Screens/Auth`)
                                }
                            }
                            }>
                                {userData && userData.profile_picture ? (
                                    <Image source={{ uri: userData.profile_picture }} style={styles.image} />
                                ) : (
                                    <Image source={require('../../assets/images/profil4.jpg')} style={styles.image} />
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.plusButton}
                                onPress={async () => {
                                    if (!user) {
                                        Alert.alert(
                                            t('userFeed.accessDeniedTitle'),
                                            t('userFeed.loginRequiredMessage')
                                        );
                                        router.push(`../Screens/Auth`);
                                        return;
                                    }


                                    if (!user.emailVerified) {
                                        Alert.alert(
                                            t('userFeed.emailVerificationTitle'),
                                            t('userFeed.emailVerificationMessage'),
                                            [
                                                {
                                                    text: t('userFeed.resendButton'),
                                                    onPress: async () => {
                                                        try {
                                                            await sendEmailVerification(user);
                                                            Alert.alert(
                                                                t('userFeed.emailSentTitle'),
                                                                t('userFeed.emailSentMessage')
                                                            );
                                                        } catch (error) {
                                                            console.error("Error sending verification email:", error);
                                                            Alert.alert(
                                                                t('userFeed.errorTitle'),
                                                                t('userFeed.emailSendErrorMessage')
                                                            );
                                                        }
                                                    }
                                                },
                                                {
                                                    text: t('userFeed.closeButton'),
                                                    style: "cancel"
                                                }
                                            ]
                                        );
                                        return;
                                    }


                                    router.push(`../Screens/addReview`);
                                }}
                            >
                                <Ionicons name="add" size={20} color="white" />
                            </TouchableOpacity>


                        </View>
                        <View style={[styles.infoContainer, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
                            <View style={[styles.view, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                                <Ionicons name="location-sharp" size={24} color="black" />

                                {/* <Text style={styles.address}>{address || location?.latitude}</Text>
                                <Text style={styles.address}>{address || location?.longitude}</Text> */}
                                <Text style={styles.address}>{userData?.address || "jerusalem israel"}</Text>
                                <TouchableOpacity onPress={() => setShowLanguageModal(true)} style={styles.languageIcon}>
                                    <Ionicons name="globe-outline" size={24} color="black" style={{ marginRight: 30 }} />
                                </TouchableOpacity>
                                <Modal
                                    visible={showLanguageModal}
                                    transparent={true}
                                    animationType="fade"
                                    onRequestClose={() => setShowLanguageModal(false)}
                                >
                                    <TouchableOpacity
                                        style={styles.modalOverlay}
                                        activeOpacity={1}
                                        onPressOut={() => setShowLanguageModal(false)}
                                    >
                                        <View style={styles.modalContainer}>
                                            <TouchableOpacity onPress={() => { changeLanguage('en'); setShowLanguageModal(false); }}>
                                                <Text style={styles.languageOption}>English</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity onPress={() => { changeLanguage('he'); setShowLanguageModal(false); }}>
                                                <Text style={styles.languageOption}>עברית</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </TouchableOpacity>
                                </Modal>

                            </View>
                            <Text style={[styles.header, { textAlign: isRTL ? 'right' : 'left' }]}>
                                {t('welcome', { name: userData?.first_name || t('Guest') })}
                            </Text>
                        </View>
                    </View>

                    <SearchBar search={search} setSearch={setSearch} onSearch={onSearch} showHistory={showHistory} setShowHistory={setShowHistory} searchResults={searchResults} />
                    {showError &&
                        <Text style={{ color: "red" }}>empty search, please enter your search</Text>
                    }
                    <FilterBar filter={filter} setFilter={setFilter} />
                    <HotelList hotels={hotels} loading={loading} type={'all'} />

                    {lovedHotels.length > 0 &&
                        <MyFavorite hotels={hotels} lovedHotels={lovedHotels} loading={loading} />

                    }
                    <View style={{ marginTop: 20 }}>
                        <HotelListScreen type={"all"} />
                    </View>

                </View>
            </ScrollView>
        </TouchableWithoutFeedback >
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    profileContainer: {
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    address: { fontSize: 16, marginTop: 3 },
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

    languagePickerContainer: { backgroundColor: '#f0f0f0', borderRadius: 10, paddingHorizontal: 10, marginLeft: 250, height: 30, padding: 5, width: 100 },
    languagePicker: { borderWidth: 0, }
    ,
    headerContainer: {
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16
    },

    infoContainer: {
        flex: 1,
    },
    header: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    scrollContainer: {
        flexGrow: 1,
        padding: 12,
    },
    languageIcon: {
        alignSelf: 'flex-end',
        left: 20,
        marginBottom: 16
    },

    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },

    modalContainer: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 10,
        elevation: 5,
        width: 200,
        marginRight: 50,

    },

    languageOption: {
        fontSize: 18,
        paddingVertical: 10,
        textAlign: 'center',
        color: '#333',
    },

});

export default UserFeed;
