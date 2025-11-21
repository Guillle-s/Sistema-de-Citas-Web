import React, { useEffect, useState } from "react";
import API from "../api";

export default function Citas(){
  const [citas, setCitas] = useState([]);
  const [doctores, setDoctores] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [form, setForm] = useState({ pacienteId: "", doctorId: "", motivo: "", fecha: "", hora: "" });

  const load = async () => {
    const [rc, rp, rcit] = await Promise.all([
      API.get("/doctores"),
      API.get("/pacientes"),
      API.get("/citas")
    ]);
    setDoctores(rc.data); setPacientes(rp.data); setCitas(rcit.data);
  };

  useEffect(()=>{ load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await API.post("/citas", form);
    setForm({ pacienteId: "", doctorId: "", motivo: "", fecha: "", hora: "" });
    load();
  };

  const remove = async (id) => {
    if(window.confirm("Eliminar cita?")) {
      await API.delete(`/citas/${id}`);
      load();
    }
  };

  return (
    <div>
      <h2>Citas</h2>
      <form onSubmit={add} className="row g-2 mb-3">
        <select className="form-select col-md-3" value={form.pacienteId} onChange={e=>setForm({...form, pacienteId: e.target.value})} required>
          <option value="">Seleccionar paciente</option>
          {pacientes.map(p=> <option key={p._id} value={p._id}>{p.nombre}</option>)}
        </select>
        <select className="form-select col-md-3" value={form.doctorId} onChange={e=>setForm({...form, doctorId: e.target.value})} required>
          <option value="">Seleccionar doctor</option>
          {doctores.map(d=> <option key={d._id} value={d._id}>{d.nombre} - {d.especialidad}</option>)}
        </select>
        <input className="form-control col-md-2" placeholder="Fecha" type="date" value={form.fecha} onChange={e=>setForm({...form, fecha: e.target.value})} required/>
        <input className="form-control col-md-1" placeholder="Hora" type="time" value={form.hora} onChange={e=>setForm({...form, hora: e.target.value})} required/>
        <input className="form-control col-md-2" placeholder="Motivo" value={form.motivo} onChange={e=>setForm({...form, motivo: e.target.value})} required/>
        <div className="col-md-1"><button className="btn btn-primary w-100">Añadir</button></div>
      </form>

      <table className="table">
        <thead><tr><th>Paciente</th><th>Doctor</th><th>Fecha</th><th>Hora</th><th>Motivo</th><th>Acciones</th></tr></thead>
        <tbody>
          {citas.map(c => (
            <tr key={c._id}>
              <td>{c.pacienteId?.nombre || "—"}</td>
              <td>{c.doctorId?.nombre || "—"}</td>
              <td>{c.fecha}</td>
              <td>{c.hora}</td>
              <td>{c.motivo}</td>
              <td><button className="btn btn-danger btn-sm" onClick={()=>remove(c._id)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
