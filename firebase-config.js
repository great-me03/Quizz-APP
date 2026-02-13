// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDJqCktKUOoHasIFqULkZQMPyaYvpiHOQs",
    authDomain: "quzxieweww.firebaseapp.com",
    databaseURL: "https://quzxieweww-default-rtdb.firebaseio.com",
    projectId: "quzxieweww",
    storageBucket: "quzxieweww.firebasestorage.app",
    messagingSenderId: "648758742330",
    appId: "1:648758742330:web:d4f53c98225fccc649d403",
    measurementId: "G-GH4BHHD53J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);