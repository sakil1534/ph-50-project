// Do Not Sher......................... 
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA7d9kQsOKQCkzorRUL_0dAmVoRxM8LJK0",
  authDomain: "firbase-cls-49.firebaseapp.com",
  projectId: "firbase-cls-49",
  storageBucket: "firbase-cls-49.firebasestorage.app",
  messagingSenderId: "1087958266107",
  appId: "1:1087958266107:web:3d8cc41d3e9247662cc05e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);