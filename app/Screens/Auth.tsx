import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert, Pressable } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useRouter } from 'expo-router';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, fetchSignInMethodsForEmail } from 'firebase/auth';
import app from '../firebase/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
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
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'he';
    const handleNext = async (data: FormData) => {
        const { email, password, confirmPassword } = data;
        const processedEmail = email.trim().toLowerCase();

        if (pendingVerificationUser) {
            await pendingVerificationUser.reload();
            if (pendingVerificationUser.emailVerified) {
                router.push({
                    pathname: '../Screens/UpdateDetails',
                    params: {
                        firstName: '',
                        lastName: '',
                        address: '',
                    },
                });
            } else {
                Alert.alert("Email not verified", "Please verify your email before continuing.");
            }
            return;
        }

        if (isLogin) {
            //  מצב התחברות
            try {
                const userCredential = await signInWithEmailAndPassword(auth, processedEmail, password);
                if (!userCredential.user.emailVerified) {
                    await sendEmailVerification(userCredential.user);
                    Alert.alert(
                        "Email Verification",
                        "Your email is not verified. A new verification email has been sent. Please check your inbox."
                    );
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
                    setLoginError("Login failed. Please check your credentials.");
                }
            }
        } else {
            // מצב הרשמה
            if (!confirmPassword || confirmPassword !== password) {
                Alert.alert("Password Confirmation", "Please confirm your password to continue.");
                return;
            }

            try {
                const newUserCredential = await createUserWithEmailAndPassword(auth, processedEmail, password);
                await sendEmailVerification(newUserCredential.user);
                setPendingVerificationUser(newUserCredential.user);
                Alert.alert("Verification Email Sent", "Please check your email to verify your account.");
            } catch (registrationError: any) {
                console.error('Registration failed:', registrationError.code, registrationError.message);
                Alert.alert('Error', `Registration failed: ${registrationError.message}`);
            }
        }
    };

    return (
        <View style={styles.container}>
            <Pressable
                onPress={() => router.back()}
                style={styles.backButton}
            >
                <Ionicons name="arrow-back" size={24} color="gray" />
            </Pressable>
            {
                isLogin === null && (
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
                )
            }
            {
                isLogin !== null && (
                    <>
                        <Text style={styles.label}>{t("auth.email")}</Text>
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
                                    placeholder={t("auth.ph1")}
                                    value={field.value || ''}
                                    onChangeText={field.onChange}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            )}
                        />
                        {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}

                        <Text style={styles.label}>{t("auth.password")}</Text>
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
                                    placeholder={t("auth.ph2")}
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
                                    {t("auth.forget")}
                                </Text>
                            </View>

                        )}

                        {!isLogin && (
                            <>
                                <Text style={styles.label}>{t("auth.confirmPassword")}</Text>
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
                                            style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                                            placeholder={t("auth.ph3")}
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

                        <Button title={isLogin ? t("auth.next") : t("auth.signUp")} onPress={handleSubmit(handleNext)} />

                    </>
                )
            }

            {
                pendingVerificationUser && (
                    <Text style={styles.infoText}>
                        {t("auth.sent")}
                    </Text>

                )
            }

        </View >
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        paddingTop: 100,
    },
    backButton: {
        position: 'absolute',
        top: 50, // שחקי עם זה לפי הצורך (אפשר גם 40 או 60)
        left: 20,
        zIndex: 10,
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
        gap: 10,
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
