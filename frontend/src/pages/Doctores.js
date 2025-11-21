import React, { useEffect, useState } from "react";
import API from "../api";

export default function Doctores(){
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ nombre: "", especialidad: "", telefono: "", correo: "" });

  const fetch = async () => {
    const res = await API.get("/doctores");
    setList(res.data);
  };

  useEffect(()=>{ fetch(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await API.post("/doctores", form);
    setForm({ nombre: "", especialidad: "", telefono: "", correo: "" });
    fetch();
  };

  const remove = async (id) => {
    if(window.confirm("Eliminar doctor?")) {
      await API.delete(`/doctores/${id}`);
      fetch();
    }
  };

  return (
    <div>
      <h2>Doctores</h2>
      <form onSubmit={add} className="row g-2 mb-3">
        <input className="form-control col-md-3" placeholder="Nombre" required value={form.nombre} onChange={e=>setForm({...form, nombre: e.target.value})}/>
        <input className="form-control col-md-3" placeholder="Especialidad" required value={form.especialidad} onChange={e=>setForm({...form, especialidad: e.target.value})}/>
        <input className="form-control col-md-3" placeholder="Teléfono" value={form.telefono} onChange={e=>setForm({...form, telefono: e.target.value})}/>
        <div className="col-md-3"><button className="btn btn-primary w-100">Agregar</button></div>
      </form>

      <table className="table">
        <thead><tr><th>Nombre</th><th>Especialidad</th><th>Teléfono</th><th>Acciones</th></tr></thead>
        <tbody>
          {list.map(d => (
            <tr key={d._id}>
              <td>{d.nombre}</td>
              <td>{d.especialidad}</td>
              <td>{d.telefono}</td>
              <td><button className="btn btn-danger btn-sm" onClick={()=>remove(d._id)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
