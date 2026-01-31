// frontend/src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDNVQYLGcfKDv7rI4U37MpJohGtun0I1-I",
  authDomain: "voxa-3.firebaseapp.com",
  projectId: "voxa-3",
  storageBucket: "voxa-3.firebasestorage.app",
  messagingSenderId: "392318434612",
  appId: "1:392318434612:web:38f319a14750585846b961",

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, provider, db };



