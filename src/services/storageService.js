import { storage } from "../firebase/firebaseConfig";

import {
  ref,
  uploadBytes
} from "firebase/storage";

export const uploadImage = async (file) => {

  const storageRef = ref(
    storage,
    `perfiles/${file.name}`
  );

  return await uploadBytes(
    storageRef,
    file
  );
};
