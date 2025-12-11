import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA9BAon9Ev77iuwPpq-KH-VcB0CBdFCoMk",
  authDomain: "drivee-a3b09.firebaseapp.com",
  projectId: "drivee-a3b09",
  storageBucket: "drivee-a3b09.firebasestorage.app",
  messagingSenderId: "901652784352",
  appId: "1:901652784352:web:6a69fe685144ae73eddc85",
  measurementId: "G-T84S4NT8K9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
