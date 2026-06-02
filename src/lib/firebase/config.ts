import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDwqVUTaYISPNCodE0QT1acg6FITDSplaw",
  authDomain: "sam-app-78fb4.firebaseapp.com",
  databaseURL: "https://sam-app-78fb4-default-rtdb.firebaseio.com",
  projectId: "sam-app-78fb4",
  storageBucket: "sam-app-78fb4.firebasestorage.app",
  messagingSenderId: "1077415722260",
  appId: "1:1077415722260:web:a85a275f72084baaaad601",
  measurementId: "G-34CMTYW0NP",
};

// Initialize Firebase
const app: FirebaseApp = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApps()[0];

// Initialize services
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);

export default app;
