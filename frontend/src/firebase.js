// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0c9v8_mNCKVdNG9ZzT585w7dj3sRUFsg",
  authDomain: "quizzwizzy.firebaseapp.com",
  projectId: "quizzwizzy",
  storageBucket: "quizzwizzy.firebasestorage.app",
  messagingSenderId: "581503059086",
  appId: "1:581503059086:web:478cec68ca101943c9f5df",
  measurementId: "G-84HRYNZRPJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);