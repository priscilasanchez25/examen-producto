import { useState } from "react";
import { registerUser } from "../services/authService";
import UploadFile from "./UploadFile";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await registerUser(email, password);

      alert("Usuario registrado correctamente");

      setEmail("");
      setPassword("");

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="card p-4 shadow">

      <h2 className="mb-3">
        Registro de Usuario
      </h2>

      <form onSubmit={handleRegister}>

        <div className="mb-3">
          <label className="form-label">
            Correo
          </label>

          <input
            type="email"
            className="form-control"
            placeholder="Ingrese su correo"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Contraseña
          </label>

          <input
            type="password"
            className="form-control"
            placeholder="Ingrese su contraseña"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Foto de Perfil
          </label>

          <UploadFile />
        </div>

        <button
          type="submit"
          className="btn btn-success"
        >
          Registrarse
        </button>

      </form>

    </div>
  );
}

export default Register;