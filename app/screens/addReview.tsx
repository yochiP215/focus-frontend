
import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Pressable, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import Slider from '@react-native-community/slider';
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
    const hotelName = typeof params.hotelName === 'string' ? params.hotelName : undefined;
    const { control, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            rating: 1,
            hotelName: hotelName ?? '',
        }
    });

    const [cUser, setCuser] = useState<any | null>(null);
    const [currentDate, setCurrentDate] = useState<string>('');
    const [imageUris, setImageUris] = useState<string[]>([]);
    const [search, setSearch] = useState<string>('');
    const [searchResults, setSearchResults] = useState<HotelSuggestion[]>([]);
    const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
    const [hotelSelected, setHotelSelected] = useState(false);
    const auth = getAuth(app);
    const user = auth.currentUser;
    const uid = user?.uid;
    const ratingValue = watch('rating') ?? 0;
    const isHotelPreselected = !!hotelId;
    const [hotelList, setHotelList] = useState<string[]>([])
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'he';



    const debouncedSearch = useMemo(() =>
        debounce(async (text: string) => {
            if (text.trim() === '') {
                setSearchResults([]);
                return;
            }
            const results = await getSearches(text);
            console.log(results.hotels.name)
            setSearchResults(results.hotels)
        }, 400)
        , []);

    useEffect(() => {
        console.log('search changed:', search);
        if (!isHotelPreselected && !hotelSelected) {
            debouncedSearch(search);
            return () => debouncedSearch.cancel();
        }
    }, [search]);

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
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
        setCurrentDate(formattedDate);
        console.log(uid);
        if (uid) {
            const fetchUser = async () => {
                try {
                    if (typeof uid === 'string') {
                        const user = await getUser(uid);
                        setCuser(user);
                        console.log(cUser);
                    }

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
        }
    }, [hotelId]);



    return (
        <View style={styles.container}>
            <Pressable
                onPress={() =>
                    router.push({
                        pathname: '../Screens/UserFeed',
                        params: {
                            uid: uid || '',
                        }
                    })
                }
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
                                style={[
                                    styles.input,
                                    error && { borderColor: 'red', borderWidth: 1 },
                                    { textAlign: isRTL ? 'right' : 'left' }
                                ]}
                                placeholder={t("addReview.hotel_name_placeholder")}
                                placeholderTextColor="#999"
                                value={hotelName ?? field.value ?? ''}
                                onChangeText={(text) => {
                                    if (!hotelName) { // אם אין hotelName, אפשר לעדכן את השדה
                                        field.onChange(text);
                                        setSearch(text);
                                    }
                                }}
                                editable={!hotelName} // אם יש hotelName, השדה לא יהיה ניתן לעריכה
                            />
                            {error && <Text style={styles.errorText}>{error.message}</Text>}
                            {!hotelName && searchResults.length > 0 && (
                                <ScrollView style={styles.suggestions}>
                                    {searchResults.map((result, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            onPress={() => {
                                                field.onChange(result.name);
                                                setSearch(result.name);
                                                setSelectedHotelId(result.id);
                                                setSearchResults([]);
                                                setHotelSelected(true);
                                            }}
                                        >
                                            <Text style={styles.suggestionText}>{result.name}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            )}
                        </>
                    )}
                />


            </View>
            <Text style={styles.sliderValue}>
                {Number.isInteger(ratingValue) ? ratingValue : ratingValue.toFixed(1)}
            </Text>
            <Controller
                control={control}
                name="rating"
                rules={{
                    required: t("addReview.rating_required"),
                    min: {
                        value: 1,
                        message: t("addReview.rating_min"),
                    },
                }}
                render={({ field: { value, onChange }, fieldState: { error } }) => (
                    <>
                        <Text style={styles.dateText}>{t("addReview.rating_label")}</Text>
                        <Slider
                            style={{ width: '100%', height: 40 }}
                            minimumValue={1}
                            maximumValue={5}
                            step={0.5}
                            value={value ?? 1}
                            onValueChange={onChange}
                            minimumTrackTintColor="#007AFF"
                            maximumTrackTintColor="#d3d3d3"
                            thumbTintColor="#007AFF"
                        />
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
                                style={[styles.input, error && { borderColor: 'red', borderWidth: 1 }, { textAlign: isRTL ? 'right' : 'left' }]}
                                placeholder={t("addReview.rating_text_placeholder")}
                                placeholderTextColor="#999"
                                value={field.value ?? ''}
                                onChangeText={field.onChange}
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
        </View>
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
        fontSize: 16,
        marginBottom: 6,
        color: '#444',
        fontWeight: '500',
    },
    ratingValue: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
        color: '#007AFF',
    },
    sliderValue: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
        marginTop: 8,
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
    },
    suggestions: {
        backgroundColor: '#fff',
        borderColor: '#ccc',
        borderWidth: 1,
        maxHeight: 150, // או כל גובה שתבחרי
        padding: 10,
        marginBottom: 10,
    },
    suggestionText: {
        paddingVertical: 5,
        fontSize: 16,
    },
});

export default AddReview;