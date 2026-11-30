import { useState } from "react";
import { uploadImage } from "../services/storageService";

function UploadFile() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {

    if (!file) {
      alert("Seleccione una imagen");
      return;
    }

    try {

      await uploadImage(file);

      setMessage(
        "Imagen subida correctamente"
      );

    } catch (error) {

      console.error(error);

      setMessage(
        "Error al subir la imagen"
      );
    }
  };

  return (
    <div>

      <input
        type="file"
        className="form-control mb-2"
        accept="image/*"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button
        type="button"
        className="btn btn-secondary"
        onClick={handleUpload}
      >
        Subir Foto
      </button>

      {message && (
        <p className="text-success mt-2">
          {message}
        </p>
      )}

    </div>
  );
}

export default UploadFile;