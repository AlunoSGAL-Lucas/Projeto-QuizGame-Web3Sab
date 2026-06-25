import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8or9i3zhGelfEW3UpuJFvRuvWP6zqXKY",
  authDomain: "projetoquizsglucas.firebaseapp.com",
  projectId: "projetoquizsglucas",
  storageBucket: "projetoquizsglucas.firebasestorage.app",
  messagingSenderId: "454769243503",
  appId: "1:454769243503:web:a7fafa8e8136801855a49a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exporta banco de dados
export const db = getFirestore(app);