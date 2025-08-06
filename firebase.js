// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Your Firebase config here
const firebaseConfig = {
  apiKey: "AIzaSyDKsuHHeYyRWfTGrEeOHsAEMgSj0ZHlIYE",
  authDomain: "netflix-af8c6.firebaseapp.com",
  projectId: "netflix-af8c6",
  storageBucket: "netflix-af8c6.appspot.com",
  messagingSenderId: "556688783122",
  appId: "1:556688783122:web:1f85ccb653ed4b99ef65cb",
  measurementId: "G-QBBQDLYTDE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};
