import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";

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

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
