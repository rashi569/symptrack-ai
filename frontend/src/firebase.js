// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtXNviSu9mPPTJHLyWlw8ux5Ec-wMAxOs",
  authDomain: "symptrack-9b168.firebaseapp.com",
  projectId: "symptrack-9b168",
  storageBucket: "symptrack-9b168.firebasestorage.app",
  messagingSenderId: "103052461411",
  appId: "1:103052461411:web:c8796e4fccdc3ed0ecbf56"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export default app;
export { auth, db };