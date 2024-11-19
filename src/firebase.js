import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAjGlCgRkluGt3FB22L68ru63EamiPYKgs",
    authDomain: "studdata-fae1d.firebaseapp.com",
    projectId: "studdata-fae1d",
    storageBucket: "studdata-fae1d.firebasestorage.app",
    messagingSenderId: "241998034753",
    appId: "1:241998034753:web:ff31f7578267fb9de0d3c0",
    measurementId: "G-KQHLPT68W7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
