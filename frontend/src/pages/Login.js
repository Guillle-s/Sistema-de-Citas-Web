import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("rol", res.data.rol);
      localStorage.setItem("nombre", res.data.nombre);
      setMsg("");
      navigate("/citas");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Error de login");
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h2>Iniciar sesión</h2>
      {msg && <div className="alert alert-danger">{msg}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input type="password" className="form-control mb-2" placeholder="Contraseña" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <button className="btn btn-primary">Entrar</button>
      </form>
    </div>
  );
}
