
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
export const firebaseConfig = {
    apiKey: "AIzaSyCqwZzrULrh1sa6QZ35BN8ybslMSJxX-aI",
    authDomain: "authtofocus.firebaseapp.com",
    projectId: "authtofocus",
    storageBucket: "authtofocus.firebasestorage.com",
    messagingSenderId: "718430083304",
    appId: "1:718430083304:web:11df40342e2488448c515d",
    measurementId: "G-2QLMVJ6KFJ"
};
// const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const app=initializeApp(firebaseConfig);
export const auth = getAuth(app);
// export { app };