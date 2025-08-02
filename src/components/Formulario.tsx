import React, { useState } from "react";
import Swal from "sweetalert2";
import "./styles/formulario.css";

export default function Formulario() {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    deporte: "",
    genero: "",
    departamento: "",
    edad: "",
    Toyota: false,
    Nissan: false,
    Honda: false,
    Mitsubishi: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    Swal.fire({
      title: "¡Formulario enviado!",
      text: "Gracias por completar el formulario",
      icon: "success",
    });
  };

  const departamentos = [
    "Alta Verapaz", "Baja Verapaz", "Chimaltenango", "Chiquimula", "El Progreso",
    "Escuintla", "Guatemala", "Huehuetenango", "Izabal", "Jalapa", "Jutiapa",
    "Petén", "Quetzaltenango", "Quiché", "Retalhuleu", "Sacatepéquez",
    "San Marcos", "Santa Rosa", "Sololá", "Suchitepéquez", "Totonicapán", "Zacapa"
  ];

  return (
    <div className="formulario-container">
      <h1>Bienvenido</h1>
      <h2>Formulario</h2>
      <form onSubmit={handleSubmit}>
        <label>Nombre:</label>
        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} />

        <label>Apellido:</label>
        <input type="text" name="apellido" value={formData.apellido} onChange={handleChange} />

        <label>Deporte favorito:</label>
        <select name="deporte" value={formData.deporte} onChange={handleChange}>
          <option value="">Seleccione</option>
          <option value="futbol">Fútbol</option>
          <option value="basquetbol">Basquetbol</option>
          <option value="tenis">Tenis</option>
        </select>

        <label>Género:</label>
        <label>
          <input type="radio" name="genero" value="Masculino" onChange={handleChange} />
          Masculino
        </label>
        <label>
          <input type="radio" name="genero" value="Femenino" onChange={handleChange} />
          Femenino
        </label>

        <label>Departamento donde reside:</label>
        <select name="departamento" value={formData.departamento} onChange={handleChange}>
          <option value="">Seleccione</option>
          {departamentos.map((dep) => (
            <option key={dep} value={dep}>{dep}</option>
          ))}
        </select>

        <label>¿Es mayor de edad?</label>
        <input type="text" name="edad" value={formData.edad} onChange={handleChange} />

        <p>¿Qué autos tiene?</p>
        {["Toyota", "Nissan", "Honda", "Mitsubishi"].map((auto) => (
          <label key={auto}>
            <input
              type="checkbox"
              name={auto}
              checked={(formData as any)[auto]}
              onChange={handleChange}
            />
            {auto}
          </label>
        ))}

        <br />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}
