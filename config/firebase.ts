// config/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// configuration Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDTGW5wHkJBEeyvvSMfqknSuBG263BDMqI",
  authDomain: "info-endo-mobile.firebaseapp.com",
  projectId: "info-endo-mobile",
  storageBucket: "info-endo-mobile.firebasestorage.app",
  messagingSenderId: "775085453132",
  appId: "1:775085453132:web:bf8ff96cd7405e31c4a9e9",
  measurementId: "G-ZQEPLGCLZB"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Exporter les services dont vous aurez besoin
export const db = getFirestore(app);      // Base de données
export const auth = getAuth(app);    // Authentification
export const storage = getStorage(app);  // Stockage de fichiers

export default app;