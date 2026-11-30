import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB2oHpq_j3zF-Fy8BKLlMvMi83V7AlNM5U",
  authDomain: "proyectos-2bf59.firebaseapp.com",
  projectId: "proyectos-2bf59",
  storageBucket: "proyectos-2bf59.firebasestorage.app",
  messagingSenderId: "625916132773",
  appId: "1:625916132773:web:da323445704cc76d627c4c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);