import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { checkIfEmailExists } from '../api/AuthService';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../app/_layout'

type RootStackNavigationProp = StackNavigationProp<RootStackParamList, 'Auth'>;

type FormData = {
    email: string;
    password: string;
    confirmPassword: string;
};

const Auth: React.FC = () => {
    const { control, handleSubmit, setError, formState: { errors }, watch } = useForm<FormData>();
    const [emailExists, setEmailExists] = useState<boolean>(false);
    const [isLogin, setIsLogin] = useState<boolean>(true);
    const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
    const [showInfoText, setShowInfoText] = useState<boolean>(false);

    const password = watch('password');
    const navigation = useNavigation<RootStackNavigationProp>();
    let email: string;
    let pass: string;
    const handleEmailChange = async (email: string) => {
        try {
            const exists = await checkIfEmailExists(email);
            setEmailExists(exists);
        } catch (error) {
            Alert.alert('Error', 'Failed to check email');
        }
    };
    const handleNext = () => {
        handleSubmit(async (data) => {
            if (emailExists) {
                if (data.password === "correctPassword") {
                    navigation.navigate('UserFeed');
                } else {
                    Alert.alert('Error', 'Incorrect password');
                }
            } else {
                setIsLogin(false)

                setShowConfirmPassword(true);
                setShowInfoText(true);
                if (data.password === data.confirmPassword) {
                    navigation.navigate('UpdateDetails', {
                        userDetails: {
                            firstName: "John",
                            lastName: "Doe",
                            address: "123 Street"
                        }
                    });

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
                        value={field.value ?? ''}
                        onChangeText={(text) => {
                            email = text;
                            field.onChange(text);
                            handleEmailChange(text);
                        }}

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
                                    pass = text;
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

});

export default Auth;
