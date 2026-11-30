import { useState, useRef } from "react";
import SimpleReactValidator from "simple-react-validator";
import { saveUser } from "../services/firestoreService";

function ContactForm() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: ""
  });

  const [, forceUpdate] = useState();

  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: "El campo :attribute es obligatorio.",
        email: "El correo no es válido.",
        numeric: "Solo se permiten números."
      }
    })
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validator.current.allValid()) {

      await saveUser(form);

      alert("Datos guardados correctamente");

      setForm({
        nombre: "",
        correo: "",
        telefono: ""
      });

      validator.current.hideMessages();
    } else {
      validator.current.showMessages();
      forceUpdate(1);
    }
  };

  return (

        <div className="card p-4 shadow">

      <h2>Formulario de Registro</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label>Nombre</label>

          <input
            type="text"
            name="nombre"
            className="form-control"
            value={form.nombre}
            onChange={handleChange}
          />

          <div className="text-danger">
            {
              validator.current.message(
                "nombre",
                form.nombre,
                "required|min:3"
              )
            }
          </div>
        </div>

        <div className="mb-3">
          <label>Correo</label>

          <input
            type="email"
            name="correo"
            className="form-control"
            value={form.correo}
            onChange={handleChange}
          />

          <div className="text-danger">
            {
              validator.current.message(
                "correo",
                form.correo,
                "required|email"
              )
            }
          </div>
        </div>

        <div className="mb-3">
          <label>Teléfono</label>

          <input
            type="text"
            name="telefono"
            className="form-control"
            value={form.telefono}
            onChange={handleChange}
          />

          <div className="text-danger">
            {
              validator.current.message(
                "telefono",
                form.telefono,
                "required|numeric"
              )
            }
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Guardar
        </button>

      </form>
    </div>
  );
}

export default ContactForm;