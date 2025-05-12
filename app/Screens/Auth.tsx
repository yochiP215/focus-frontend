import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useRouter } from 'expo-router';
import { getUser } from '../../api/AuthService'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import app from '../firebase/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';

type FormData = {
    email: string;
    password: string;
    confirmPassword: string;
};

const Auth: React.FC = () => {
    const [pendingVerificationUser, setPendingVerificationUser] = useState<any>(null);
    const { control, handleSubmit, setError, formState: { errors }, watch } = useForm<FormData>();
    const [emailExists, setEmailExists] = useState<boolean>(false);
    const [isLogin, setIsLogin] = useState<boolean>(true);
    const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
    const [showInfoText, setShowInfoText] = useState<boolean>(false);
    const [emailValue, setEmailValue] = useState<string>('');
    const [passwordValue, setPasswordValue] = useState<string>('');
    const router = useRouter();
    const password = watch('password');
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const auth = getAuth(app);

    const handleNext = async (data: FormData) => {
        const { email, password, confirmPassword } = data;
        const processedEmail = email.trim().toLowerCase();

        if (pendingVerificationUser) {
            await pendingVerificationUser.reload();
            if (pendingVerificationUser.emailVerified) {
                console.log("go to updateDetails");
                router.push({
                    pathname: '../Screens/UpdateDetails',
                    params: {
                        firstName: 'david',
                        lastName: 'levi',
                        address: '123456789',
                    },
                });
            } else {
                Alert.alert("Email not verified", "Please make sure to verify your email before continuing.");
            }
            return;
        }

        try {
            console.log('Trying to log in with:', processedEmail, password);
            const userCredential = await signInWithEmailAndPassword(auth, processedEmail, password);
            if (userCredential.user) {
                console.log('Login successful. User UID:', userCredential.user.uid);
                Alert.alert('Success', 'Logged in successfully!');
                AsyncStorage.setItem("user", "true");
                router.push({
                    pathname: '../Screens/UserFeed',
                    params: { uid: userCredential.user.uid },
                });
            }
        } catch (loginError: any) {
            console.log('Login attempt failed with error:', loginError.code, loginError.message);
            if (loginError.code === 'auth/invalid-credential') {
                setIsLogin(false);
                setShowConfirmPassword(true);
                console.log('User not found, attempting registration...');
                if (!data.confirmPassword || data.confirmPassword !== data.password) {
                    Alert.alert("Password Confirmation", "Please confirm your password to continue.");
                    return;
                }
                try {

                    const newUserCredential = await createUserWithEmailAndPassword(auth, processedEmail, password);
                    await sendEmailVerification(newUserCredential.user);
                    setPendingVerificationUser(newUserCredential.user);
                    if (newUserCredential.user) {
                        console.log('Registration successful. User UID:', newUserCredential.user.uid);
                        Alert.alert("Verification Email Sent", "Please check your email to verify your account.");
                        AsyncStorage.setItem("user", "true");
                        // router.push({
                        //     pathname: '/screens/UpdateDetails',
                        //     params: {
                        //         firstName: 'david',
                        //         lastName: 'levi',
                        //         address: '123456789',
                        //     },
                        // });
                    }
                } catch (registrationError: any) {
                    console.error('Registration failed with error:', registrationError.code, registrationError.message);
                    Alert.alert('Error', `Registration failed: ${registrationError.message}`);
                }
            } else {
                Alert.alert('Login Error', `Code: ${loginError.code}, Message: ${loginError.message}`);
            }
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Email</Text>
            <Controller
                control={control}
                name="email"
                rules={{
                    required: "Email is required",
                    pattern: {
                        value: emailPattern,
                        message: "Please enter a valid email address"
                    }
                }}
                render={({ field }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Enter your email"
                        value={emailValue}
                        onChangeText={(text) => {
                            setEmailValue(text);
                            field.onChange(text);
                        }}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                )}

            />

            {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}

            <Text style={styles.label}>Password</Text>
            <Controller
                control={control}
                name="password"
                rules={
                    emailExists
                        ? { required: "Password is required" }
                        : {
                            required: "Password is required",
                            pattern: {
                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                message:
                                    "Password must have at least 8 characters, one uppercase, one lowercase, one number, and one special character",
                            },
                        }
                }
                render={({ field }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Enter your password"
                        value={field.value ?? ''}
                        onChangeText={(text) => {
                            setPasswordValue(text);
                            field.onChange(text);
                        }}
                        secureTextEntry
                    />
                )}
            />
            {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

            {!isLogin && (
                <>
                    <Text style={styles.label}>Confirm Password</Text>
                    <Controller
                        control={control}
                        name="confirmPassword"
                        rules={{
                            required: "Confirm Password is required",
                            validate: (value) =>
                                value === password || 'Passwords do not match',
                        }}
                        render={({ field }) => (
                            <TextInput
                                style={styles.input}
                                placeholder="Confirm your password"
                                value={field.value || ''}
                                onChangeText={field.onChange}
                                secureTextEntry
                            />
                        )}
                    />
                    {errors.confirmPassword && (
                        <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>
                    )}
                </>
            )}

            <Button title={isLogin ? "Next" : "Sign Up"} onPress={handleSubmit(handleNext)} />

            {pendingVerificationUser && (
                <Text style={styles.infoText}>
                    We sent you a verification email. Once you've verified it, press Next to continue.
                </Text>
            )}
            {/* {pendingVerificationUser && (
                <>
                    <Text style={styles.infoText}>
                        We sent you a verification email. Once you've verified it, press the button below.
                    </Text>
                    <Button
                        title="I verified my email"
                        onPress={async () => {
                            await pendingVerificationUser.reload();
                            if (pendingVerificationUser.emailVerified) {
                                router.push({
                                    pathname: './UpdateDetails',
                                    params: {
                                      firstName: userDetails.firstName || '',
                                      lastName: userDetails.lastName || '',
                                      address: userDetails.address || '',
                                    }
                                  });

                                router.push({
                                    pathname: './UpdateDetails',
                                    params: {
                                        firstName: 'david',
                                        lastName: 'levi',
                                        address: '123456789',
                                    }
                                });
                            } else {
                                Alert.alert("Email not verified", "Please make sure to verify your email before continuing.");
                            }
                        }}
                    /> */}
            {/* </>
            )} */}

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#fff',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    input: {
        height: 40,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    errorText: {
        color: 'red',
        fontSize: 12,
    },
    infoText: {
        color: 'blue',
        fontSize: 14,
        marginBottom: 10,
    },
    checkEmailText: {
        color: 'green',
        fontSize: 14,
        marginBottom: 10,
    }

});

export default Auth;
