import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { getAuth } from 'firebase/auth';
import app from '../firebase/firebase';
import { sendVerificationCode, verifyCode } from '../../api/AuthService';
import Loader from '../../components/Loader';
import NotFoundScreen from '../Screens/NotFoundScreen';
import { useRouter } from 'expo-router';



const EmailVerification = () => {
    const auth = getAuth(app);
    const user = auth.currentUser;
    const [code, setCode] = useState('');
    const [loadingSend, setLoadingSend] = useState(false);
    const [loadingVerify, setLoadingVerify] = useState(false);
    const [codeSent, setCodeSent] = useState(false);
   
    const router = useRouter();

    const handleSendCode = async () => {
        if (!user?.email) {
            Alert.alert('Error', 'Email not found.');
            return;
        }

        setLoadingSend(true);
        try {
            const response = await sendVerificationCode(user.email);
            if (response.success) {
                setCodeSent(true);
                Alert.alert('Success', 'Verification code sent to your email.');
            } else {
                Alert.alert('Error', 'Failed to send verification code.');
            }
        } catch (error: any) {
            if (error.response && error.response.status === 404) {
                router.push('../../Screens/NotFoundScreen');
            } else {
                Alert.alert('Error', 'Verification failed.');
            }
        } finally {
            setLoadingVerify(false);
        }
    };

    const handleVerifyCode = async () => {
        if (!user?.email || code.trim().length === 0) {
            Alert.alert('Error', 'Please enter the verification code.');
            return;
        }

        setLoadingVerify(true);
        try {
            const response = await verifyCode(user.email, code.trim());
            if (response.success) {
                Alert.alert('Success', 'Email verified successfully!');
            } else {
                Alert.alert('Invalid Code', 'The code is incorrect or expired.');
            }
        } catch (error) {
            Alert.alert('Error', 'Verification failed.');
        } finally {
            setLoadingVerify(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Email Verification</Text>

            <Button
                title="Send Verification Code"
                onPress={handleSendCode}
                disabled={loadingSend}
            />
            {loadingSend && <Loader />}

            {codeSent && (
                <>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter verification code"
                        keyboardType="numeric"
                        value={code}
                        onChangeText={setCode}
                    />

                    <Button
                        title="Verify Code"
                        onPress={handleVerifyCode}
                        disabled={loadingVerify}
                    />
                    {loadingVerify && <Loader />}

                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 24,
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 22,
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        marginVertical: 12,
        borderRadius: 8,
        textAlign: 'center',
        fontSize: 18,
    },
});

export default EmailVerification;
