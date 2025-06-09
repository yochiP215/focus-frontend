import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Alert, AppState, AppStateStatus } from 'react-native';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import { useRouter } from 'expo-router';
import app from '../firebase/firebase';
import { useForm, Controller } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';

type FormData = {
    email: string;
};

const ForgotPassword: React.FC = () => {
    const { control, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [loading, setLoading] = useState(false);
    const [resetLinkSent, setResetLinkSent] = useState(false);
    const appState = useRef(AppState.currentState);
    const router = useRouter();
    const auth = getAuth(app);

    const onSubmit = async (data: FormData) => {
        const { email } = data;
        if (!email) {
            Alert.alert("Validation Error", "Please enter your email address.");
            return;
        }

        try {
            setLoading(true);
            await sendPasswordResetEmail(auth, email.trim().toLowerCase());
            Alert.alert("Email Sent", "Please check your inbox for a password reset link.");
            setResetLinkSent(true);
        } catch (error: any) {
            console.error(error);
            Alert.alert("Error", error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const subscription = AppState.addEventListener("change", handleAppStateChange);
        return () => subscription.remove();
    }, [resetLinkSent]);

    const handleAppStateChange = (nextAppState: AppStateStatus) => {
        if (
            resetLinkSent &&
            appState.current.match(/inactive|background/) &&
            nextAppState === "active"
        ) {
            Alert.alert("you changed your password")
            router.push('../Screens/Auth'); // העברה אוטומטית למסך התחברות
        }
        appState.current = nextAppState;
    };

    return (
        <View style={styles.container}>
            <Pressable
                onPress={() =>
                    router.back()
                }
                style={{ marginBottom: 16 }}
            >
                <Ionicons name="arrow-back" size={24} color="gray" />
            </Pressable>
            <Text style={styles.title}>Reset Password</Text>
            <Text style={styles.label}>Enter your email address:</Text>
            <Controller
                control={control}
                name="email"
                rules={{ required: 'Email is required', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                )}
            />
            {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
            <Pressable style={styles.button} onPress={handleSubmit(onSubmit)} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? "Sending..." : "Send Reset Link"}</Text>
            </Pressable>
        </View>
    );
};

export default ForgotPassword;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#4a90e2',
        textAlign: 'center',
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
    },
    input: {
        height: 40,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    button: {
        backgroundColor: '#4a90e2',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    errorText: {
        color: 'red',
        fontSize: 12,
    },
});
