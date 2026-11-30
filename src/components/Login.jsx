import { useState } from "react";
import { loginUser } from "../services/authService";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      await loginUser(
        email,
        password
      );

      alert("Inicio de sesión exitoso");

      onLoginSuccess();

    } catch (error) {

      alert("Correo o contraseña incorrectos");

    }
  };

  return (
        <div className="card p-4 shadow">

      <h3 className="mb-4">
        Iniciar Sesión
      </h3>

      <form onSubmit={handleLogin}>

        <div className="mb-3">

          <label className="form-label">
            Correo Electrónico
          </label>

          <input
            type="email"
            className="form-control"
            placeholder="correo@ejemplo.com"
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

        <button
          type="submit"
          className="btn btn-primary me-2"
        >
          Ingresar
        </button>

      </form>

    </div>
  );
}

export default Login;