import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const [form, setForm] = useState({ nombre: "", email: "", password: "", rol: "admin" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Error");
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h2>Registro</h2>
      {msg && <div className="alert alert-danger">{msg}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
        <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input type="password" className="form-control mb-2" placeholder="Contraseña" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <select className="form-select mb-2" value={form.rol} onChange={e => setForm({...form, rol: e.target.value})}>
          <option value="admin">Administrador</option>
          <option value="doctor">Doctor</option>
        </select>
        <button className="btn btn-success">Registrar</button>
      </form>
    </div>
  );
}
