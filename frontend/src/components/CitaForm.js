import React, { useState } from "react";
import api from "../api";

export default function CitaForm({ onCitaAdded }) {
  const [form, setForm] = useState({
    paciente: "",
    doctor: "",
    fecha: "",
    motivo: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/citas", form);
    onCitaAdded();
    setForm({ paciente: "", doctor: "", fecha: "", motivo: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="row g-2">
        <div className="col-md-3">
          <input
            type="text"
            name="paciente"
            className="form-control"
            placeholder="Paciente"
            value={form.paciente}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            name="doctor"
            className="form-control"
            placeholder="Doctor"
            value={form.doctor}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="date"
            name="fecha"
            className="form-control"
            value={form.fecha}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            name="motivo"
            className="form-control"
            placeholder="Motivo"
            value={form.motivo}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <button className="btn btn-primary mt-3">Registrar Cita</button>
    </form>
  );
}
