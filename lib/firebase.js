import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA3iVK6sI6S9Jn1vUusOtq9xtsso0vjO6E",
  authDomain: "araye-8aa51.firebaseapp.com",
  projectId: "araye-8aa51",
  storageBucket: "araye-8aa51.firebasestorage.app",
  messagingSenderId: "927409494645",
  appId: "1:927409494645:web:056fc0bac52598715bb63c",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
