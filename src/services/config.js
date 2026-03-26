import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Datos de configuración de firebase
const firebaseConfig = {
  apiKey: "AIzaSyCm9Pmh1t0tkx9Equ5adtnCMgG93F0ak5I",
  authDomain: "ecommerce-silvera-3fc19.firebaseapp.com",
  projectId: "ecommerce-silvera-3fc19",
  storageBucket: "ecommerce-silvera-3fc19.firebasestorage.app",
  messagingSenderId: "669140652550",
  appId: "1:669140652550:web:5f00b06eeb46c52c1b2987"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos la base de datos para usarla en nuestros componentes
export const db = getFirestore(app);