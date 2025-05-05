import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../app/_layout'

import { getUser } from '../api/AuthService'
import { getAuth } from 'firebase/auth';
import { fetchSignInMethodsForEmail, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";




type RootStackNavigationProp = StackNavigationProp<RootStackParamList, 'Auth'>;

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

    const password = watch('password');
    const navigation = useNavigation<RootStackNavigationProp>();
    const auth = getAuth();
    const user = auth.currentUser;
    const handleEmailChange = async (email: string) => {

        try {
            const exists = await fetchSignInMethodsForEmail(auth, email);
            exists.length > 0 ? setEmailExists(true) : setEmailExists(false);
            console.log(exists);
        } catch (error) {
            Alert.alert('Error', 'Failed to check email');
        }
    };
    const handleNext = () => {
        handleSubmit(async (data) => {
            if (emailExists) {
                try {
                    const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
                    if (userCredential.user) {
                        navigation.navigate('UserFeed', {
                            user: {
                                // uid: user?.uid || '',
                                uid: userCredential.user.uid,
                            }
                        });
                    }
                } catch (error: any) {
                    if (error.code === 'auth/wrong-password') {
                        Alert.alert('Error', 'Incorrect password');
                    }
                }
            } else {
                setIsLogin(false);
                setShowConfirmPassword(true);
                setShowInfoText(true);

                if (data.password === data.confirmPassword) {
                    try {
                        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
                        const user = userCredential.user;
                        // const userDetails = await getUser(user.uid);

                        await sendEmailVerification(user);
                        Alert.alert("Check your email", "We sent a verification email. Please verify your email before continuing.");
                        setPendingVerificationUser(user);
                        // navigation.navigate('UpdateDetails', {
                        //     userDetails: {
                        //         firstName: userDetails.firstName || '',
                        //         lastName: userDetails.lastName || '',
                        //         address: userDetails.address || '',
                        //         imageUrl: userDetails.imageUrl,
                        //     }
                        // });
                    } catch (error: any) {
                        console.error('שגיאת הרשמה או getUser:', error);
                        Alert.alert('error', error.message);
                    }
                } else {
                    Alert.alert('error', 'password is not match');
                }
            }
        })();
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
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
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
                        onBlur={() => handleEmailChange(field.value)}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                )}

            />

            {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}

            {emailExists && (
                <>
                    <Text style={styles.label}>Password</Text>
                    <Controller
                        control={control}
                        name="password"
                        rules={{ required: "Password is required" }}
                        render={({ field }) => (
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your password"
                                value={field.value || ''}
                                onChangeText={(text) => {

                                    field.onChange(text);
                                }}
                                secureTextEntry
                            />
                        )}
                    />
                    {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
                </>
            )}

            {!emailExists && (
                <>
                    <Text style={styles.label}>Password</Text>
                    <Controller
                        control={control}
                        name="password"
                        rules={{
                            required: "Password is required",
                            pattern: {
                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                message: "Password must have at least 8 characters, one uppercase, one lowercase, one number, and one special character"
                            }
                        }}
                        render={({ field }) => (
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your password"
                                value={field.value ?? ''}
                                onChangeText={field.onChange}
                                secureTextEntry
                            />
                        )}
                    />
                    {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

                    {showInfoText && (
                        <Text style={styles.infoText}>User does not exist, please confirm password to sign up</Text>
                    )}

                    {showConfirmPassword && (
                        <>
                            <Text style={styles.label}>Confirm Password</Text>
                            <Controller
                                control={control}
                                name="confirmPassword"
                                rules={{
                                    required: "Confirm Password is required",
                                    validate: (value) => value === password || 'Passwords do not match'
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
                            {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>}
                        </>
                    )}
                </>
            )}
            <Button title={isLogin ? "Next" : "Sign Up"} onPress={handleNext} />
            {pendingVerificationUser && (
                <>
                    <Text style={styles.infoText}>
                        We sent you a verification email. Once you've verified it, press the button below.
                    </Text>
                    <Button
                        title="I verified my email"
                        onPress={async () => {
                            await pendingVerificationUser.reload();
                            if (pendingVerificationUser.emailVerified) {
                                // const userDetails = await getUser(pendingVerificationUser.uid);
                                // navigation.navigate('UpdateDetails', {
                                //     userDetails: {
                                //         firstName: userDetails.firstName || '',
                                //         lastName: userDetails.lastName || '',
                                //         address: userDetails.address || '',
                                //     }
                                // });
                                navigation.navigate('UpdateDetails', {
                                    userDetails: {
                                        firstName: 'david',
                                        lastName: 'cohen',
                                        address: '123 address',
                                    }
                                });
                            } else {
                                Alert.alert("Email not verified", "Please make sure to verify your email before continuing.");
                            }
                        }}
                    />
                </>
            )}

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
