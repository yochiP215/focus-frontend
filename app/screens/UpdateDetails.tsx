
import React, { useState, useEffect } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { View, Text, TextInput, StyleSheet, Alert, Image, TouchableOpacity, Pressable } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from 'react-native';
import { updateUserDetails, getUser } from '../../api/AuthService'
import ProfilePictureUploader from '../../components/ProfilePictureUploader';
import app from '../firebase/firebase'
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getAuth } from 'firebase/auth';
import { useTranslation } from 'react-i18next';
import MyFavorite from '@/components/MyFavorite';
import { useLovedHotels } from '@/hooks/LovedHotelsContext';
import DetectObject from '../../src/index'

const UpdateDetails: React.FC = () => {
    const router = useRouter();
    const [image, setImage] = useState<string | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const { t } = useTranslation();
    const { control, handleSubmit, formState: { errors }, reset } = useForm({
        defaultValues: {
            firstName: '',
            lastName: '',
            address: '',
            imageUrl: '',
        },
    });
    const auth = getAuth(app);
    const user = auth.currentUser;
    const { lovedHotels } = useLovedHotels();

    const onSubmit = async (data: any) => {
        try {
            if (!user) {
                Alert.alert("Error", "You must be logged in to update details.");
                router.push('../../Screens/Auth');
                return;
            }
            const uid = user!.uid;
            const updatedDetails = {
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                imageUrl: data.imageUrl || image,

            };
            const result = await updateUserDetails(uid, updatedDetails);
            console.log(result);
            if (result.message?.toLowerCase().includes('user')) {
                Alert.alert('Success', 'Your details have been updated successfully');
                router.push({
                    pathname: './UserFeed',
                    params: {
                        uid: user?.uid || '',
                    }
                });
            } else {
                Alert.alert('Error', 'There was an issue updating your details');
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong, please try again later');
        }
    };
    const uploadImageToFirebase = async (fileUri: string) => {
        const storage = getStorage();
        const fileName = fileUri.split('/').pop();
        const storageRef = ref(storage, `profileImages/${fileName}`);
        const fileBlob = await fetch(fileUri).then(res => res.blob());

        await uploadBytes(storageRef, fileBlob);
        const downloadURL = await getDownloadURL(storageRef);
        return downloadURL;
    };
    useEffect(() => {
        const fetchUserDetails = async () => {
            if (!user) {
                console.log("No user logged in, skipping fetchUserDetails.");
                return;
            };
            try {
                const uid = user?.uid;
                const userData = await getUser(uid);
                console.log(userData);
                if (!userData) {
                    return;
                }
                reset({
                    firstName: userData?.first_name || '',
                    lastName: userData?.last_name || '',
                    address: userData?.address || '',
                    imageUrl: userData?.profilePicture || ''
                });
                if (userData?.profilePicture) {
                    setImage(userData.profilePicture);
                }
            } catch (error) {
                Alert.alert('Error', 'Failed to load user details');
            }
        };

        fetchUserDetails();
    }, [user]);



    useEffect(() => {
        (async () => {
            await ImagePicker.requestMediaLibraryPermissionsAsync();
            await ImagePicker.requestCameraPermissionsAsync();
        })();
    }, []);
    return (

        <View style={styles.container}>
            <Pressable onPress={() => router.back()} style={{ marginBottom: 16 }}>
                <Ionicons name="arrow-back" size={24} color="gray" />
            </Pressable>
            {user && (
                <TouchableOpacity onPress={() => { router.push('../../Screens/SettingsScreen') }}>
                    <Ionicons name="settings" size={24} color="#007AFF" />
                </TouchableOpacity>
            )}
            <Text style={styles.title}>{t("update.title")}</Text>
            <View style={styles.profileImageWrapper}>
                <Image
                    source={
                        image
                            ? { uri: image }
                            : require('../../assets/images/profile.jpg')
                    }
                    style={styles.profileImage}
                />
                <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.editIcon}>
                    <Ionicons name="camera" size={24} color="white" />
                </TouchableOpacity>
            </View>

            <Modal visible={modalVisible} animationType="slide" transparent={true}>
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        {/* <ProfilePictureUploader onClose={async (imageUri) => {
                            // if (imageUri) {
                            //     try {
                            //         const newImageUrl = await uploadImageToFirebase(imageUri);
                            //         setImage(newImageUrl);
                            //         reset((prev) => ({ ...prev, imageUrl: newImageUrl }));

                            //     } catch (error) {
                            //         Alert.alert('Error', 'Something went wrong while uploading the image');
                            //     }
                            // }
                            setModalVisible(false);
                        }} /> */}
                        <ProfilePictureUploader onClose={async (imageUri) => {
                            setImage(imageUri)
                        }}>

                        </ProfilePictureUploader>
                    </View>
                </View>
            </Modal>
            <View style={styles.inputWrapper}>
                <Ionicons name="person" size={20} color="#888" style={styles.inputIcon} />
                <Controller
                    control={control}
                    name="firstName"
                    rules={{ required: t("update.firstNameRequired") }}
                    render={({ field }) => (
                        <TextInput
                            style={styles.input}
                            placeholder={t("update.firstName")}
                            value={field.value ?? ''}
                            onChangeText={field.onChange}
                        />
                    )}
                />
            </View>
            {errors.firstName && typeof errors.firstName.message === 'string' && (
                <Text style={styles.errorText}>{errors.firstName.message}</Text>
            )}
            <View style={styles.inputWrapper}>
                <Ionicons name="person-outline" size={20} color="#888" style={styles.inputIcon} />
                <Controller
                    control={control}
                    name="lastName"
                    rules={{ required: t("update.lastNameRequired") }}
                    render={({ field }) => (
                        <TextInput
                            style={styles.input}
                            placeholder={t("update.lastName")}
                            value={field.value ?? ''}
                            onChangeText={field.onChange}
                        />
                    )}
                />
            </View>
            {errors.lastName && typeof errors.lastName.message === 'string' && (
                <Text style={styles.errorText}>{errors.lastName.message}</Text>
            )}
            <View style={styles.inputWrapper}>
                <Ionicons name="location" size={20} color="#888" style={styles.inputIcon} />
                <Controller
                    control={control}
                    name="address"
                    rules={{ required: t("update.addressRequired") }}
                    render={({ field }) => (
                        <TextInput
                            style={styles.input}
                            placeholder={t("update.address")}
                            value={field.value ?? ''}
                            onChangeText={field.onChange}
                        />
                    )}
                />
            </View>
            {errors.address && typeof errors.address.message === 'string' && (
                <Text style={styles.errorText}>{errors.address.message}</Text>
            )}

            <TouchableOpacity style={styles.Button} onPress={handleSubmit(onSubmit)}>
                <Text style={styles.ButtonText}>{t("auth.next")}</Text>
            </TouchableOpacity>
            <DetectObject />
            {!user && (
                <>
                    <TouchableOpacity style={styles.Button} onPress={() => router.push('../../Screens/Auth')}>
                        <Text style={styles.ButtonText}>{t("update.SignUpOrLogin")}</Text>
                    </TouchableOpacity>
                </>
            )}
            {lovedHotels.length > 0 && <MyFavorite />}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        paddingHorizontal: 20,
        paddingTop: 40,
        backgroundColor: '#fff',
    },
    profileImageWrapper: {
        alignItems: 'center',
        marginBottom: 20,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#007AFF',

    },
    editIcon: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: '#007AFF',
        borderRadius: 50,
        padding: 6,
    },
    title: {
        fontSize: 15,
        textAlign: 'center',
        marginBottom: 20,
        fontFamily: 'Calibri'
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        backgroundColor: '#f7f7f7',
        paddingLeft: 10,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        paddingVertical: 2,
    },
    Button: {
        backgroundColor: '#007AFF',
        paddingVertical: 8,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 10,
        width: '50%',
        alignSelf: 'flex-end',
    },
    ButtonText: {
        color: 'white',
        fontSize: 16,
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginBottom: 10,
    },
    modalBackground: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContainer: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
    },
});

export default UpdateDetails;