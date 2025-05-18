import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert, Pressable } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useRouter } from 'expo-router';
import { getUser } from '../../api/AuthService'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, fetchSignInMethodsForEmail } from 'firebase/auth';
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
    const [isLogin, setIsLogin] = useState<boolean | null>(null);
    const [loginError, setLoginError] = useState<string | null>(null);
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
                router.push({
                    pathname: '../Screens/UpdateDetails',
                    params: {
                        firstName: 'david',
                        lastName: 'levi',
                        address: '123456789',
                    },
                });
            } else {
                Alert.alert("Email not verified", "Please verify your email before continuing.");
            }
            return;
        }

        if (isLogin) {
            // 👇 מצב התחברות
            try {
                const userCredential = await signInWithEmailAndPassword(auth, processedEmail, password);
                if (!userCredential.user.emailVerified) {
                    Alert.alert("Email not verified", "Please verify your email before logging in.");
                    return;
                }
                console.log('Login successful. User UID:', userCredential.user.uid);
                Alert.alert('Success', 'Logged in successfully!');
                AsyncStorage.setItem("user", "true");
                router.push({
                    pathname: '../Screens/addReview',
                    params: { uid: userCredential.user.uid },
                });
            } catch (error: any) {
                console.log('Login error:', error.code, error.message);
                if (error.code === 'auth/invalid-credential') {
                    setLoginError("Invalid password. Please try again.");
                } else {
                    setLoginError("Login failed. Please check your credentials.");
                }
            }
        } else {
            // 👇 מצב הרשמה
            if (!confirmPassword || confirmPassword !== password) {
                Alert.alert("Password Confirmation", "Please confirm your password to continue.");
                return;
            }

            try {
                const newUserCredential = await createUserWithEmailAndPassword(auth, processedEmail, password);
                await sendEmailVerification(newUserCredential.user);
                setPendingVerificationUser(newUserCredential.user);
                Alert.alert("Verification Email Sent", "Please check your email to verify your account.");
                // אל תעביר דף עדיין, חכה שהמשתמש ילחץ שוב
            } catch (registrationError: any) {
                console.error('Registration failed:', registrationError.code, registrationError.message);
                Alert.alert('Error', `Registration failed: ${registrationError.message}`);
            }
        }
    };

    return (
        <View style={styles.container}>
            {isLogin === null && (
                <View style={styles.switchButtons}>
                    <Pressable
                        style={[styles.switchButton, isLogin === true && styles.activeSwitch]}
                        onPress={() => setIsLogin(true)}
                    >
                        <Text style={[styles.switchText, isLogin === true && styles.activeSwitchText]}>Login</Text>
                    </Pressable>
                    <Pressable
                        style={[styles.switchButton, isLogin === false && styles.activeSwitch]}
                        onPress={() => setIsLogin(false)}
                    >
                        <Text style={[styles.switchText, isLogin === false && styles.activeSwitchText]}>Sign Up</Text>
                    </Pressable>
                </View>
            )}
            {isLogin !== null && (
                <>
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
                                value={field.value || ''}
                                onChangeText={field.onChange}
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
                                    field.onChange(text);
                                    setLoginError(null);
                                }}
                                secureTextEntry
                            />
                        )}
                    />
                    {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
                    {loginError && <Text style={styles.errorText}>{loginError}</Text>}
                    {isLogin && (
                        <View style={{ alignItems: 'flex-end', marginBottom: 20 }}>
                            <Text
                                style={styles.forgotPasswordText}
                                onPress={() => router.push('../Screens/ForgotPassword')}
                            >
                                Forgot Password?
                            </Text>
                        </View>

                    )}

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

                </>
            )}

            {pendingVerificationUser && (
                <Text style={styles.infoText}>
                    A verification email has been sent. Please check your inbox and verify your email.
                    Once done, press the "Sign Up" button again to continue.
                </Text>

            )}

        </View>
    );
}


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
    switchButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 30,
        gap: 10, // קצת רווח בין הכפתורים
    },
    switchButton: {
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 20,
        backgroundColor: '#e0e0e0',
    },
    activeSwitch: {
        backgroundColor: '#4a90e2',
    },
    switchText: {
        color: '#333',
        fontWeight: 'bold',
        fontSize: 16,
    },
    activeSwitchText: {
        color: 'white',
    },
    modeTitle: {
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#4a90e2',
    },
    forgotPasswordText: {
        color: '#4a90e2',
        textAlign: 'right',
        marginBottom: 20,
        textDecorationLine: 'underline',
    },




});

export default Auth;
