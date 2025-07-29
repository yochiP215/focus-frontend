

import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Pressable, ScrollView, FlatList } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { getUser } from '../../api/AuthService';
import ImagePickerComponent from './ImagePickerComponent';
import { router, useLocalSearchParams } from 'expo-router';
import debounce from 'lodash.debounce';
import { getSearches } from '../../api/searchesService';
import { Ionicons } from '@expo/vector-icons';
import { getAuth } from 'firebase/auth';
import app from '../firebase/firebase';
import { useTranslation } from 'react-i18next';
import { addReviewToHotel } from '../../api/reviewService';


type FormData = {
    hotelName: string;
    rating: number;
    ratingText: string;
};
type HotelSuggestion = {
    id: string;
    name: string;
};

const AddReview: React.FC = () => {
    const params = useLocalSearchParams();
    const hotelId = typeof params.hotelId === 'string' ? params.hotelId : undefined;
    const hotelNameParam = typeof params.hotelName === 'string' ? params.hotelName : undefined;
    const { control, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            rating: 1,
            hotelName: hotelNameParam ?? '',
        }
    });

    const [cUser, setCuser] = useState<any | null>(null);
    const [currentDate, setCurrentDate] = useState<string>('');
    const [imageUris, setImageUris] = useState<string[]>([]);
    const [search, setSearch] = useState<string>(hotelNameParam ?? '');
    const [searchResults, setSearchResults] = useState<HotelSuggestion[]>([]);
    const [selectedHotelId, setSelectedHotelId] = useState<string | null>(hotelId ?? null);
    const [hotelSelected, setHotelSelected] = useState(!!hotelId);
    const auth = getAuth(app);
    const user = auth.currentUser;
    const uid = user?.uid;
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'he';

    const debouncedSearch = useMemo(() =>
        debounce(async (text: string) => {
            if (text.trim() === '') {
                setSearchResults([]);
                return;
            }
            const results = await getSearches(text);
            setSearchResults(results.data.hotels);
        }, 400),
        []
    );

    useEffect(() => {
        if (!hotelSelected) {
            debouncedSearch(search);
        }
        return () => debouncedSearch.cancel();
    }, [search, hotelSelected, debouncedSearch]);


    const onSubmit = async (data: FormData) => {
        if (!selectedHotelId || !user?.uid) {
            Alert.alert("Error", "Missing hotelId or user ID");
            return;
        }
        const review = {
            rating: data.rating,
            text: data.ratingText,
            pictures: imageUris,
        };
        try {
            await addReviewToHotel(selectedHotelId, review, uid!);
            Alert.alert('Success', 'Review added successfully!');
            router.push('../Screens/UserFeed');
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Something went wrong while submitting the review.');
        }
    };

    useEffect(() => {
        const date = new Date();
        const formattedDate = date.toLocaleDateString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        });
        setCurrentDate(formattedDate);
        if (uid) {
            const fetchUser = async () => {
                try {
                    const userData = await getUser(uid);
                    setCuser(userData);
                } catch (error) {
                    console.error('Error fetching user data:', error);
                }
            };
            fetchUser();
        }
    }, [uid]);

    useEffect(() => {
        if (hotelId) {
            setSelectedHotelId(hotelId);
            setHotelSelected(true);
            if (hotelNameParam) {
                setValue('hotelName', hotelNameParam);
            }
        }
    }, [hotelId, hotelNameParam, setValue]);

    return (
        <View style={styles.container}>
            <Pressable
                onPress={() => router.push({ pathname: '../Screens/UserFeed', params: { uid: uid || '' } })}
                style={{ marginBottom: 16 }}
            >
                <Ionicons name="arrow-back" size={24} color="gray" />
            </Pressable>
            <Text style={styles.dateText}>{currentDate}</Text>
            {cUser ? (
                <View style={{ marginBottom: 20 }}>
                    <Text style={styles.userName}>{t("addReview.hello")}, {cUser.first_name}!</Text>
                </View>
            ) : (
                <Text style={styles.userName}>Loading...</Text>
            )}
            <View>
                <Controller
                    control={control}
                    name="hotelName"
                    rules={{ required: t("addReview.hotel_name_required") }}
                    render={({ field, fieldState: { error } }) => (
                        <>
                            <TextInput
                                style={[styles.input, error && { borderColor: 'red', borderWidth: 1 }, { textAlign: isRTL ? 'right' : 'left' }]}
                                placeholder={t("addReview.hotel_name_placeholder")}
                                placeholderTextColor="#999"
                                value={field.value}
                                onChangeText={(text) => {
                                    field.onChange(text);
                                    if (!hotelSelected) {
                                        setSearch(text);
                                    }
                                }}
                                editable={!hotelSelected}
                            />
                            {error && <Text style={styles.errorText}>{error.message}</Text>}
                            {!hotelSelected && searchResults.length > 0 && (
                                <FlatList
                                    style={styles.suggestions}
                                    data={searchResults}
                                    keyExtractor={(item) => item.id.toString()}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            onPress={() => {
                                                field.onChange(item.name);
                                                setSearch(item.name);
                                                setSelectedHotelId(item.id);
                                                setSearchResults([]);
                                                setHotelSelected(true);
                                            }}
                                        >
                                            <Text style={styles.suggestionText}>{item.name}</Text>
                                        </TouchableOpacity>
                                    )}
                                />
                            )}
                        </>
                    )}
                />
            </View>
            <Controller
                control={control}
                name="rating"
                rules={{
                    required: t("addReview.rating_required"),
                    min: { value: 1, message: t("addReview.rating_min") },
                }}
                render={({ field: { value, onChange }, fieldState: { error } }) => (
                    <>
                        <Text style={styles.label}>{t("addReview.rating_label")}</Text>
                        <View style={styles.starsContainer}>
                            {Array.from({ length: 5 }).map((_, index) => {
                                const ratingValue = index + 1;
                                return (
                                    <TouchableOpacity key={ratingValue} onPress={() => onChange(ratingValue)}>
                                        <Ionicons
                                            name={value >= ratingValue ? 'star' : 'star-outline'}
                                            size={32}
                                            color={value >= ratingValue ? '#ffc107' : '#bdc3c7'}
                                            style={{ marginHorizontal: 5 }}
                                        />
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                        {error && <Text style={styles.errorText}>{error.message}</Text>}
                    </>
                )}
            />



            <View>
                <Controller
                    control={control}
                    name="ratingText"
                    rules={{ required: t("addReview.rating_text_required") }}
                    render={({ field, fieldState: { error } }) => (
                        <>
                            <TextInput
                                style={[styles.input, { height: 100, textAlignVertical: 'top' }, error && { borderColor: 'red', borderWidth: 1 }, { textAlign: isRTL ? 'right' : 'left' }]}
                                placeholder={t("addReview.rating_text_placeholder")}
                                placeholderTextColor="#999"
                                value={field.value ?? ''}
                                onChangeText={field.onChange}
                                multiline={true}
                            />
                            {error && <Text style={styles.errorText}>{error.message}</Text>}
                        </>
                    )}
                />
            </View>
            <View>
                <ImagePickerComponent onImagesSelected={(uris) => setImageUris(uris)} />
            </View>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit(onSubmit)}>
                <Text style={styles.submitButtonText}>{t("addReview.addReview")}</Text>
            </TouchableOpacity>




     
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 60,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        flex: 1,
    },
    input: {
        backgroundColor: '#f2f2f2',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        marginBottom: 20,
        color: '#333',
    },
    label: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 10,
    },
    starsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 20,
    },
    dateText: {
        marginBottom: 5,
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    userName: {
        marginBottom: 20,
        fontSize: 22,
        fontWeight: 'bold',
        color: '#007AFF',
    },
    submitButton: {
        backgroundColor: '#007AFF',
        paddingVertical: 14,
        borderRadius: 12,
        marginTop: 20,
        alignItems: 'center',
        alignSelf: 'center',
        width: '60%',
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    errorText: {
        color: 'red',
        fontSize: 14,
        marginTop: -15,
        marginBottom: 10,
        textAlign: 'center'
    },
    suggestions: {
        backgroundColor: '#fff',
        borderColor: '#ccc',
        borderWidth: 1,
        maxHeight: 150,
        padding: 10,
        marginBottom: 10,
        position: 'absolute',
        top: 55,
        left: 20,
        right: 20,
        zIndex: 1,
    },
    suggestionText: {
        paddingVertical: 5,
        fontSize: 16,
    },
});

export default AddReview;