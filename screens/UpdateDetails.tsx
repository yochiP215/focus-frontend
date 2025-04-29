

// import React, { useState, useEffect } from 'react';
// import * as ImagePicker from 'expo-image-picker';
// import { View, Text, TextInput, StyleSheet, Alert, Image, TouchableOpacity } from 'react-native';
// import { useForm, Controller } from 'react-hook-form';
// import { Ionicons } from '@expo/vector-icons';
// import { Modal } from 'react-native';
// import { RouteProp, useRoute } from '@react-navigation/native';
// import { RootStackParamList } from '../app/_layout'
// import { updateUserDetails } from '../api/AuthService'
// import { useNavigation } from '@react-navigation/native';
// import { StackNavigationProp } from '@react-navigation/stack';
// import ProfilePictureUploader from '../components/ProfilePictureUploader';
// import { getAuth } from 'firebase/auth';
// import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
// import * as FileSystem from 'expo-file-system';




// type RootStackNavigationProp = StackNavigationProp<RootStackParamList>;
// type UpdateDetailsRouteProp = RouteProp<RootStackParamList, 'UpdateDetails'>;

// const UpdateDetails: React.FC = () => {
//     const route = useRoute<UpdateDetailsRouteProp>();
//     const { userDetails } = route.params;
//     const navigation = useNavigation<RootStackNavigationProp>();
//     const [image, setImage] = useState<string | null>(userDetails.imageUrl ?? null);
//     const [modalVisible, setModalVisible] = useState(false);
//     const { control, handleSubmit, formState: { errors } } = useForm({
//         defaultValues: {
//             firstName: userDetails.firstName,
//             lastName: userDetails.lastName,
//             address: userDetails.address,
//             imageUrl: userDetails.imageUrl, 
//         },
//     });
//     const auth = getAuth();
//     const user = auth.currentUser;
//     const onSubmit = async (data: any) => {
//         try {
//             const uid = user!.uid;
//             const updatedDetails = {
//                 firstName: data.firstName,
//                 lastName: data.lastName,
//                 address: data.address,
//                 imageUrl: image, 

//             };
//             const result = await updateUserDetails(uid, updatedDetails);
//             if (result.success) {
//                 Alert.alert('Success', 'Your details have been updated successfully');
//                 navigation.navigate('UserFeed', {
//                     user:{
//                         uid: user?.uid || '',
//                     }
//                 });
//             } else {
//                 Alert.alert('Error', 'There was an issue updating your details');

//             }
//         } catch (error) {
//             Alert.alert('Error', 'Something went wrong, please try again later');
//         }
//     };
//     const uploadImageToFirebase = async (fileUri: string) => {
//         const storage = getStorage();
//         const fileName = fileUri.split('/').pop(); 
//         const storageRef = ref(storage, `profileImages/${fileName}`);
//         const fileBlob = await fetch(fileUri).then(res => res.blob());

//         await uploadBytes(storageRef, fileBlob);
//         const downloadURL = await getDownloadURL(storageRef);
//         return downloadURL;
//     };


//     useEffect(() => {
//         (async () => {
//             await ImagePicker.requestMediaLibraryPermissionsAsync();
//             await ImagePicker.requestCameraPermissionsAsync();
//         })();
//     }, []);
//     return (
//         <View style={styles.container}>
//             <Text style={styles.title}>Enter your personal details</Text>
//             <View style={styles.profileImageWrapper}>
//                 <Image
//                     source={
//                         image
//                             ? { uri: image }
//                             : require('../assets/images/profile.jpg')
//                     }
//                     style={styles.profileImage}
//                 />
//                 <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.editIcon}>
//                     <Ionicons name="camera" size={24} color="white" />
//                 </TouchableOpacity>
//             </View>

//             <Modal visible={modalVisible} animationType="slide" transparent={true}>
//                 <View style={styles.modalBackground}>
//                     <View style={styles.modalContainer}>
//                         <ProfilePictureUploader onClose={async (imageUri) => {
//                             if (imageUri) {
//                                 try {
//                                     const newImageUrl = await uploadImageToFirebase(imageUri); 
//                                     setImage(newImageUrl); 
//                                 } catch (error) {
//                                     Alert.alert('Error', 'Something went wrong while uploading the image');
//                                 }
//                             }
//                             setModalVisible(false);  
//                         }} />
//                     </View>
//                 </View>
//             </Modal>
//             <View style={styles.inputWrapper}>
//                 <Ionicons name="person" size={20} color="#888" style={styles.inputIcon} />
//                 <Controller
//                     control={control}
//                     name="firstName"
//                     rules={{ required: 'First Name is required' }}
//                     render={({ field }) => (
//                         <TextInput
//                             style={styles.input}
//                             placeholder="First Name"
//                             value={field.value ?? ''}
//                             onChangeText={field.onChange}
//                         />
//                     )}
//                 />
//             </View>
//             {errors.firstName && typeof errors.firstName.message === 'string' && (
//                 <Text style={styles.errorText}>{errors.firstName.message}</Text>
//             )}
//             <View style={styles.inputWrapper}>
//                 <Controller
//                     control={control}
//                     name="lastName"
//                     rules={{ required: 'Last Name is required' }}
//                     render={({ field }) => (
//                         <TextInput
//                             style={styles.input}
//                             placeholder="       Last Name"
//                             value={field.value ?? ''}
//                             onChangeText={field.onChange}
//                         />
//                     )}
//                 />
//             </View>
//             {errors.lastName && typeof errors.lastName.message === 'string' && (
//                 <Text style={styles.errorText}>{errors.lastName.message}</Text>
//             )}
//             <View style={styles.inputWrapper}>
//                 <Ionicons name="location" size={20} color="#888" style={styles.inputIcon} />
//                 <Controller
//                     control={control}
//                     name="address"
//                     rules={{ required: 'Address is required' }}
//                     render={({ field }) => (
//                         <TextInput
//                             style={styles.input}
//                             placeholder="Address"
//                             value={field.value ?? ''}
//                             onChangeText={field.onChange}
//                         />
//                     )}
//                 />
//             </View>
//             {errors.address && typeof errors.address.message === 'string' && (
//                 <Text style={styles.errorText}>{errors.address.message}</Text>
//             )}

//             <TouchableOpacity style={styles.nextButton} onPress={handleSubmit(onSubmit)}>
//                 <Text style={styles.nextButtonText}>→   NEXT</Text>
//             </TouchableOpacity>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         paddingHorizontal: 20,
//         backgroundColor: '#fff',
//     },
//     profileImageWrapper: {
//         alignItems: 'center',
//         marginBottom: 20,
//     },
//     profileImage: {
//         width: 100,
//         height: 100,
//         borderRadius: 50,
//     },
//     editIcon: {
//         position: 'absolute',
//         bottom: 5,
//         right: 5,
//         backgroundColor: '#4F63AC',
//         borderRadius: 50,
//         padding: 6,
//     },
//     title: {
//         fontSize: 15,
//         textAlign: 'center',
//         marginBottom: 20,
//         fontFamily: 'Calibri'
//     },
//     inputWrapper: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         width: '100%',
//         backgroundColor: '#f7f7f7',
//         paddingLeft: 10,
//         paddingVertical: 12,
//         borderBottomWidth: 1,
//         borderBottomColor: '#ccc',
//     },
//     inputIcon: {
//         marginRight: 10,
//     },
//     input: {
//         flex: 1,
//         paddingVertical: 2,
//     },
//     nextButton: {
//         backgroundColor: '#4F63AC',
//         paddingVertical: 8,
//         borderRadius: 5,
//         alignItems: 'center',
//         marginTop: 10,
//         width: '28%',
//         alignSelf: 'flex-end',
//     },
//     nextButtonText: {
//         color: 'white',
//         fontSize: 16,
//     },
//     errorText: {
//         color: 'red',
//         fontSize: 12,
//         marginBottom: 10,
//     },
//     modalBackground: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     },
//     modalContainer: {
//         backgroundColor: 'white',
//         padding: 20,
//         borderRadius: 10,
//     },
// });

// export default UpdateDetails;
