import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Button,
    TouchableOpacity,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import {
    getAuth,
    updatePassword,
    reauthenticateWithCredential,
    EmailAuthProvider,
} from 'firebase/auth';
import { useRouter } from 'expo-router';
import app from '../firebase/firebase';
import { Feather } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

interface FormData {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

const ChangePasswordScreen = () => {
    const { control, handleSubmit, formState: { errors }, watch } = useForm<FormData>();
    const auth = getAuth(app);
    const router = useRouter();

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    // הפונקציה להמרת שגיאות Firebase להודעות ידידותיות למשתמש
    const getFriendlyError = (error: any): string => {
        const errorCode = error.code || '';

        switch (errorCode) {
            case 'auth/wrong-password':
                return 'The current password is incorrect. Please try again.';
            case 'auth/weak-password':
                return 'The new password is too weak. It should be at least 6 characters.';
            case 'auth/too-many-requests':
                return 'Too many failed attempts. Please try again later.';
            case 'auth/requires-recent-login':
                return 'For security reasons, please log in again before changing your password.';
            default:
                return 'An unexpected error occurred. Please try again or check your connection.';
        }
    };

    const onSubmit = async (data: FormData) => {
        const { currentPassword, newPassword, confirmPassword } = data;
        const user = auth.currentUser;

        if (!user || !user.email) {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'User not logged in.',
            });
            return;
        }

        if (newPassword !== confirmPassword) {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'New passwords do not match.',
            });
            return;
        }

        try {
            const credential = EmailAuthProvider.credential(user.email, currentPassword);
            await reauthenticateWithCredential(user, credential);
            await updatePassword(user, newPassword);

            Toast.show({
                type: 'success',
                text1: 'Password Changed',
                text2: 'Your password was updated successfully.',
            });

            setTimeout(() => {
                router.push('../../Screens/UserFeed');
            }, 1500);
        } catch (error: any) {
            const friendlyMessage = getFriendlyError(error);
            console.log('Firebase error:', error);
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: friendlyMessage,
            });
        }
    };

    const renderPasswordInput = (
        name: keyof FormData,
        placeholder: string,
        show: boolean,
        setShow: React.Dispatch<React.SetStateAction<boolean>>,
        validationRules: object
    ) => (
        <Controller
            control={control}
            name={name}
            rules={validationRules}
            render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder={placeholder}
                        secureTextEntry={!show}
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                    />
                    <TouchableOpacity onPress={() => setShow(!show)} style={styles.eyeIcon}>
                        <Feather name={show ? 'eye' : 'eye-off'} size={20} color="#555" />
                    </TouchableOpacity>
                </View>
            )}
        />
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Change Password</Text>

            {renderPasswordInput(
                'currentPassword',
                'Current Password',
                showCurrent,
                setShowCurrent,
                { required: 'Current password is required' }
            )}
            {errors.currentPassword && <Text style={styles.errorText}>{errors.currentPassword.message}</Text>}

            {renderPasswordInput(
                'newPassword',
                'New Password',
                showNew,
                setShowNew,
                {
                    required: 'New password is required',
                    pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                        message: 'Password must have at least 8 characters, one uppercase, one lowercase, one number, and one special character',
                    },
                }
            )}
            {errors.newPassword && <Text style={styles.errorText}>{errors.newPassword.message}</Text>}

            {renderPasswordInput(
                'confirmPassword',
                'Confirm New Password',
                showConfirm,
                setShowConfirm,
                {
                    required: 'Please confirm your password',
                    validate: (value: string) =>
                        value === watch('newPassword') || 'Passwords do not match',
                }
            )}
            {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>}

            <Button title="Change Password" onPress={handleSubmit(onSubmit)} />

            <Toast />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#4a90e2',
    },
    inputContainer: {
        position: 'relative',
        marginBottom: 15,
    },
    input: {
        height: 45,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        fontSize: 16,
        paddingRight: 40,
    },
    eyeIcon: {
        position: 'absolute',
        right: 10,
        top: 12,
    },
    errorText: {
        color: 'red',
        marginBottom: 10,
        fontSize: 14,
    },
});

export default ChangePasswordScreen;
