import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDbqUkyxLXUL-55FdqQJKSMuXP1JR4LwjU",
  authDomain: "eventmacher-67961.firebaseapp.com",
  projectId: "eventmacher-67961",
  storageBucket: "eventmacher-67961.firebasestorage.app",
  messagingSenderId: "709995399079",
  appId: "1:709995399079:web:9f1bbc6f389e495c481882",
  measurementId: "G-3Y9E0L24LC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
