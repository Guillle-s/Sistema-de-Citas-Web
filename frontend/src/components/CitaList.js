import React from "react";
import api from "../api";

export default function CitaList({ citas, onDelete }) {
  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar esta cita?")) {
      await api.delete(`/citas/${id}`);
      onDelete();
    }
  };

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Paciente</th>
          <th>Doctor</th>
          <th>Fecha</th>
          <th>Motivo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {citas.map((cita) => (
          <tr key={cita._id}>
            <td>{cita.paciente}</td>
            <td>{cita.doctor}</td>
            <td>{new Date(cita.fecha).toLocaleDateString()}</td>
            <td>{cita.motivo}</td>
            <td>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(cita._id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
