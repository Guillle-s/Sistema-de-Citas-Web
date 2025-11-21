import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar(){
  const navigate = useNavigate();
  const nombre = localStorage.getItem("nombre");
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("rol");
    localStorage.removeItem("nombre");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Citas Médicas</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/doctores">Doctores</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/pacientes">Pacientes</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/citas">Citas</Link></li>
          </ul>
          <ul className="navbar-nav ms-auto">
            {!token ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/register">Registro</Link></li>
              </>
            ) : (
              <>
                <li className="nav-item nav-link">Hola, {nombre}</li>
                <li className="nav-item"><button className="btn btn-sm btn-outline-light" onClick={logout}>Salir</button></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
