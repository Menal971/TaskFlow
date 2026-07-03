// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBzX0h_X71n6QNMAjauHHwwujYQhopHjjg",
  authDomain: "taskflow-d32e8.firebaseapp.com",
  projectId: "taskflow-d32e8",
  storageBucket: "taskflow-d32e8.firebasestorage.app",
  messagingSenderId: "961355039273",
  appId: "1:961355039273:web:e34f14ce84baf87d1f9238"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore and export it for use in your components
export const db = getFirestore(app);