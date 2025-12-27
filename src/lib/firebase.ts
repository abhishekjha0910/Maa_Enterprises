import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyAr0jThpoSjVIy2oEfOaZS-M6BnXkD755E",
    authDomain: "maa-enterprise-b56ff.firebaseapp.com",
    projectId: "maa-enterprise-b56ff",
    storageBucket: "maa-enterprise-b56ff.firebasestorage.app",
    messagingSenderId: "101712652450",
    appId: "1:101712652450:web:52419160f72f4bbcde8ffb",
    measurementId: "G-WRSB92GS8S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);
export const storage = getStorage(app);
