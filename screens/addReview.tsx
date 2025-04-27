

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { RootStackParamList } from '../app/_layout';
import { StackNavigationProp } from '@react-navigation/stack';
import Slider from '@react-native-community/slider';
import { getUser, addReviewToHotel } from '../api/apiService';
import ImagePickerComponent from './ImagePickerComponent';



type FormData = {
    hotelName: string;
    rating: number;
    ratingText: string;
};

type AddReviewProps = {
    route: { params: { user: { uid?: string } } };
    navigation: StackNavigationProp<RootStackParamList, 'AddReview'>;
};
const AddReview = ({ route }: AddReviewProps) => {
    const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            rating: 1,
        }
    });

    const [cUser, setCUser] = useState<any | null>(null);
    const [currentDate, setCurrentDate] = useState<string>('');
    const [imageUris, setImageUris] = useState<string[]>([]);

    const ratingValue = watch('rating') ?? 0;

    const { uid } = route.params?.user ?? {};

    const onSubmit = async (data: FormData) => {
        const review = {
            ...data,
            images: imageUris,
            date: currentDate,
            userName: cUser?.firstName || 'Anonymous',
        };

        try {
            await addReviewToHotel(data.hotelName, review);
            Alert.alert('Success', 'Review added successfully!');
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

        if (uid) {
            const fetchUser = async () => {
                try {
                    const user = await getUser(uid);
                    setCUser(user);
                } catch (error) {
                    console.error('Error fetching user data:', error);
                }
            };
            fetchUser();
        }
    }, [uid]);



    return (
        <View style={styles.container}>
            <Text style={styles.dateText}>{currentDate}</Text>
            {cUser ? (
                <Text style={styles.userName}>{cUser.firstName}</Text>

            ) : (
                <Text style={styles.userName}>Loading...</Text>
            )}
            <View>
                <Controller
                    control={control}
                    name="hotelName"
                    rules={{ required: 'Hotel Name is required' }}
                    render={({ field, fieldState: { error } }) => (
                        <>
                            <TextInput
                                style={[styles.input, error && { borderColor: 'red', borderWidth: 1 }]}
                                placeholder="Hotel Name"
                                placeholderTextColor="#999"
                                value={field.value ?? ''}
                                onChangeText={field.onChange}
                            />
                            {error && <Text style={styles.errorText}>{error.message}</Text>}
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
                    required: 'Rating is required',
                    min: {
                        value: 1,
                        message: 'Rating must be at least 1',
                    },
                }}
                render={({ field: { value, onChange }, fieldState: { error } }) => (
                    <>
                        <Text style={styles.dateText}>your rating for hotel</Text>
                        <Text style={styles.sliderValue}>
                            {Number.isInteger(value) ? value : value?.toFixed(1)}
                        </Text>
                        <Slider
                            style={{ width: '100%', height: 40 }}
                            minimumValue={1}
                            maximumValue={5}
                            step={0.1}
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
                    rules={{ required: 'ratingText is required' }}
                    render={({ field, fieldState: { error } }) => (
                        <>
                            <TextInput
                                style={[styles.input, error && { borderColor: 'red', borderWidth: 1 }]}
                                placeholder="Tell us more about the hotel"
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
                <Text style={styles.submitButtonText}>Add Review</Text>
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
});

export default AddReview;

