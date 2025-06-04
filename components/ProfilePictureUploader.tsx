// import React, { useState } from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
// import * as ImagePicker from 'expo-image-picker';

// const ProfilePictureUploader: React.FC<{ onClose: (imageUri: string | null) => void }> = ({ onClose }) => {

//     const [image, setImage] = useState<string | null>(null);

//     const pickImage = async () => {
//         const result = await ImagePicker.launchImageLibraryAsync({
//             mediaTypes: ImagePicker.MediaTypeOptions.Images,
//             allowsEditing: true,
//             aspect: [1, 1],
//             quality: 1,
//         });

//         if (!result.canceled) {
//             const uri = result.assets[0].uri;
//             setImage(uri);
//             onClose(uri); 
//         }
//     };

//     const takePhoto = async () => {
//         const permission = await ImagePicker.requestCameraPermissionsAsync();
//         if (permission.status !== 'granted') {
//             alert("צריך הרשאה לשימוש במצלמה!");
//             return;
//         }

//         const result = await ImagePicker.launchCameraAsync({
//             allowsEditing: true,
//             aspect: [1, 1],
//             quality: 1,
//         });

//         if (!result.canceled) {
//             const uri = result.assets[0].uri;
//             setImage(uri);
//             onClose(uri); 
//         }
//     };

//     return (
//         <View style={styles.container}>
//             <Text style={styles.title}>בחר תמונה</Text>

//             {image && <Image source={{ uri: image }} style={styles.previewImage} />}

//             <TouchableOpacity style={styles.button} onPress={pickImage}>
//                 <Text style={styles.buttonText}>📁 בחר מהגלריה</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.button} onPress={takePhoto}>
//                 <Text style={styles.buttonText}>📸 צלם תמונה</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.closeButton} onPress={() => onClose(image)}>
//                 <Text style={styles.buttonText}>❌ סגור</Text>
//             </TouchableOpacity>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         padding: 20,
//         backgroundColor: 'white',
//         borderRadius: 10,
//         alignItems: 'center',
//     },
//     title: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         marginBottom: 10,
//     },
//     previewImage: {
//         width: 100,
//         height: 100,
//         borderRadius: 50,
//         marginBottom: 10,
//     },
//     button: {
//         backgroundColor: '#4F63AC',
//         paddingVertical: 8,
//         paddingHorizontal: 12,
//         borderRadius: 5,
//         marginTop: 10,
//     },
//     closeButton: {
//         backgroundColor: '#d9534f',
//         paddingVertical: 8,
//         paddingHorizontal: 12,
//         borderRadius: 5,
//         marginTop: 10,
//     },
//     buttonText: {
//         color: 'white',
//         fontSize: 16,
//     },
// });

// export default ProfilePictureUploader;

import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const ProfilePictureUploader: React.FC<{ onClose: (imageUri: string | null) => void }> = ({ onClose }) => {
    const [image, setImage] = useState<string | null>(null);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const takePhoto = async () => {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (permission.status !== 'granted') {
            alert("Camera permission is required!");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Choose Profile Picture</Text>

            {image && <Image source={{ uri: image }} style={styles.previewImage} />}

            <TouchableOpacity style={styles.button} onPress={pickImage}>
                <Text style={styles.buttonText}>📁 Select from Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={takePhoto}>
                <Text style={styles.buttonText}>📸 Take a Photo</Text>
            </TouchableOpacity>

            <View style={styles.actionRow}>
                <TouchableOpacity style={styles.cancelButton} onPress={() => onClose(null)}>
                    <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.saveButton, !image && { opacity: 0.5 }]}
                    onPress={() => {
                        if (image) {
                            onClose(image);
                        }
                    }}
                    disabled={!image}
                >
                    <Text style={styles.buttonText}>Save</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 16,
        alignItems: 'center',
        width: 300,
        elevation: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
    },
    previewImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: '#4F63AC',
    },
    button: {
        backgroundColor: '#4F63AC',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        marginTop: 10,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 20,
    },
    cancelButton: {
        backgroundColor: '#888',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    saveButton: {
        backgroundColor: '#28a745',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
});

export default ProfilePictureUploader;

