// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCijbmIripD07dxG_s9olaW2mgotNaRAbk",
  authDomain: "itu-lms-d354e.firebaseapp.com",
  projectId: "itu-lms-d354e",
  storageBucket: "itu-lms-d354e.firebasestorage.app",
  messagingSenderId: "882411438293",
  appId: "1:882411438293:web:b3553fa0fb7929d160625c",
  measurementId: "G-98QCT0Y5WB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);