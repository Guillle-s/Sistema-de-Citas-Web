import React, { useEffect, useState } from "react";
import API from "../api";

export default function Pacientes(){
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ nombre: "", edad: "", telefono: "" });

  const fetch = async () => {
    const res = await API.get("/pacientes");
    setList(res.data);
  };

  useEffect(()=>{ fetch(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await API.post("/pacientes", form);
    setForm({ nombre: "", edad: "", telefono: "" });
    fetch();
  };

  const remove = async (id) => {
    if(window.confirm("Eliminar paciente?")) {
      await API.delete(`/pacientes/${id}`);
      fetch();
    }
  };

  return (
    <div>
      <h2>Pacientes</h2>
      <form onSubmit={add} className="row g-2 mb-3">
        <input className="form-control col-md-4" placeholder="Nombre" required value={form.nombre} onChange={e=>setForm({...form, nombre: e.target.value})}/>
        <input className="form-control col-md-2" placeholder="Edad" type="number" required value={form.edad} onChange={e=>setForm({...form, edad: e.target.value})}/>
        <div className="col-md-4"><input className="form-control" placeholder="Teléfono" value={form.telefono} onChange={e=>setForm({...form, telefono: e.target.value})}/></div>
        <div className="col-md-2"><button className="btn btn-primary w-100">Agregar</button></div>
      </form>

      <table className="table">
        <thead><tr><th>Nombre</th><th>Edad</th><th>Teléfono</th><th>Acciones</th></tr></thead>
        <tbody>
          {list.map(p => (
            <tr key={p._id}>
              <td>{p.nombre}</td>
              <td>{p.edad}</td>
              <td>{p.telefono}</td>
              <td><button className="btn btn-danger btn-sm" onClick={()=>remove(p._id)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
