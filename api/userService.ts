import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth, signOut, deleteUser, User } from 'firebase/auth';
import app from '@/app/firebase/firebase';
import axios from 'axios';
// const API_BASE_URL = "http://10.0.2.2:8080/api/user";
const API_BASE_URL = "http://localhost:8080/api/user";

const auth = getAuth(app);

const getAuthToken = async (): Promise<string | null> => {
    try {
        if (auth.currentUser) {
            const token = await auth.currentUser.getIdToken();
            return token;
        }
        return null;
    } catch (error) {
        console.error("Error getting Firebase auth token:", error);
        return null;
    }
};

axios.interceptors.request.use(async (config) => {
    const token = await getAuthToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers['Content-Type'] = 'application/json';
    return config;
}, (error) => {
    return Promise.reject(error);
});

axios.interceptors.response.use((response) => {
    return response;
}, (error) => {
    let errorMessage = "An unknown error occurred.";
    if (error.response) {
        const { status, data } = error.response;
        errorMessage = data?.message || `Server responded with status ${status}`;
    } else if (error.request) {
        errorMessage = 'Network error: No response from server. Please check your connection.';
    } else {
        errorMessage = `Request setup error: ${error.message}`;
    }
    console.error('API Error:', errorMessage, error.config?.url);
    return Promise.reject(new Error(errorMessage));
});


// export const deleteUserAccount = async (): Promise<void> => {
//     try {
//         const currentUser = auth.currentUser;
//         if (!currentUser) {
//             throw new Error("No user currently logged in.");
//         }
//         const userId = currentUser.uid;
//         await axios.delete(`${API_BASE_URL}/${userId}` ,{
//             headers: {
//                 'x-user-uid': userId,
//             },
//         });
//         console.log("User account successfully deleted on server.");
//     } catch (error) {
//         console.error("Failed to delete user account on server:", error);
//         throw error;
//     }
// };


// export const logoutUser = async (): Promise<void> => {
//     try {
//         await signOut(auth);
//         await AsyncStorage.clear();
//         console.log("User signed out and local data cleared.");
//     } catch (error) {
//         console.error("Error during logout:", error);
//         throw new Error("An error occurred during logout. Please try again.");
//     }
// };
export const deleteUserAccount = async (): Promise<void> => {
    const currentUser: User | null = auth.currentUser;
    if (!currentUser) {
        throw new Error("No user is currently logged in.");
    }
    const userId = currentUser.uid;
    try {
       
        await axios.delete(`${API_BASE_URL}/${userId}`, { 
            headers: {
                'x-user-uid': userId,
            },
        });
        console.log("User data successfully deleted from your server.");
        await deleteUser(currentUser);
        console.log("User account permanently deleted from Firebase Authentication.");

    } catch (error: any) {
        console.error("Failed to delete user account:", error);
        if (error.code === 'auth/requires-recent-login') {
            throw new Error("This operation is sensitive and requires recent authentication. Please sign out and sign in again before deleting your account.");
        }
        if (axios.isAxiosError(error)) {
            throw new Error(error.response?.data?.message || "Failed to delete data from server.");
        }
        throw error;
    }
};
export const logoutUser = async (): Promise<void> => {
    try {
        await signOut(auth);
        await AsyncStorage.clear();
        console.log("User signed out and local data cleared.");
    } catch (error) {
        console.error("Error during logout:", error);
        throw new Error("An error occurred during logout. Please try again.");
    }
};

export const getUser = async (id: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/getUserDetails`, {
            headers: {
                'x-user-uid': id,
            },
        });

        return response.data.data;
    } catch (error: any) {
        if (error.response?.status === 404) {
            return null;
        }
        console.error('Error fetching user:', error);
        throw new Error('Failed to fetch user');
    }
};




export const updateUserDetails = async (uid: string, updatedDetails: {
    firstName: string;
    lastName: string;
    address?: string;
    imageUrl?: string;
}) => {
    try {
        const payload = {
            first_name: updatedDetails.firstName,
            last_name: updatedDetails.lastName,
            address: updatedDetails.address,
            profile_picture: updatedDetails.imageUrl
        };
        const response = await axios.post(`${API_BASE_URL}/addOrUpdateUser/`, payload, {
            headers: {
                'x-user-uid': uid,
                'Content-Type': 'application/json',
            }
        });

        return response.data;
    } catch (error) {
        console.error('Error updating user details:', error);
        throw new Error('Failed to update user details');
    }
};

