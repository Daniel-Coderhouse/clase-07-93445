import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB3BScODPvgodssd3vndb4VpzMNv6Q42U4",
  authDomain: "comision-93445.firebaseapp.com",
  projectId: "comision-93445",
  storageBucket: "comision-93445.firebasestorage.app",
  messagingSenderId: "959695812258",
  appId: "1:959695812258:web:660bbe36402b8dac9a09fb"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);