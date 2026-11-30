import { useState } from "react";

import Login from "./components/Login";
import Register from "./components/Register";
import ContactForm from "./components/ContactForm";
import ProductList from "./components/ProductList";

import "./App.css";

function App() {
  const [view, setView] = useState("home");
  const [isLogged, setIsLogged] = useState(false);

  if (isLogged) {
    return (
      <ProductList
        onLogout={() => {
          setIsLogged(false);
          setView("home");
        }}
      />
    );
  }

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
      Sistema de Venta de Productos - Exámen
      </h2>

      {view === "home" && (
        <div className="mt-4">

          <h3>Menú Principal</h3>

          <div className="mt-3">

            <button
              className="btn btn-primary me-2"
              onClick={() => setView("login")}
            >
              Login
            </button>

            <button
              className="btn btn-success me-2"
              onClick={() => setView("register")}
            >
              Registrarse
            </button>

            <button
              className="btn btn-primary"
              onClick={() => setView("contact")}
            >
              Contacto
            </button>

          </div>

          <div className="alert alert-info mt-4">
            Bienvenido al sistema. Seleccione una opción para continuar.
          </div>

        </div>
      )}

      {view === "login" && (
        <div className="mt-4">

          <button
            className="btn btn-secondary mb-3"
            onClick={() => setView("home")}
          >
            Volver
          </button>

          <Login
            onLoginSuccess={() =>
              setIsLogged(true)
            }
          />

        </div>
      )}

      {view === "register" && (
        <div className="mt-4">

          <button
            className="btn btn-secondary mb-3"
            onClick={() => setView("home")}
          >
            Volver
          </button>

          <Register />

        </div>
      )}

      {view === "contact" && (
        <div className="mt-4">

          <button
            className="btn btn-secondary mb-3"
            onClick={() => setView("home")}
          >
            Volver
          </button>

          <ContactForm />

        </div>
      )}

    </div>
  );
}

export default App;