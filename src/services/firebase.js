import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCq8_hrE4sHPEIa0uU0psiL-66DUAGUCco",
  authDomain: "techdrop-f8e12.firebaseapp.com",
  projectId: "techdrop-f8e12",
  storageBucket: "techdrop-f8e12.firebasestorage.app",
  messagingSenderId: "427985007482",
  appId: "1:427985007482:web:4bbd027f5f794f97f59cc33"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);