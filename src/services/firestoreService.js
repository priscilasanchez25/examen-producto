import { db } from "../firebase/firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

export const saveUser = async (userData) => {
  await addDoc(
    collection(db, "usuarios"),
    userData
  );
};