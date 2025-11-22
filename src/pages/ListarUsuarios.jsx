import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./GestionEmpleados.css";



export default function ListarUsuarios(){
  const [usuario, setUsuario] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [nombre, setNombre] = useState("");
  const [oficina, setOficina] = useState("");
  const [rol, setRol] = useState("");
  const [codigo, setCodigo] = useState("");
  const [open, setOpen] = useState(false);
  const [abrir, setabrir] = useState(false);



const OBTENERUSUARIOS = async () =>{
  const url = await fetch("https://thrush-finer-painfully.ngrok-free.app/asistencia_db/controlador/asistenciaControlador.php");
  const respuesta = await url.json();
setUsuario(respuesta.Mensaje);
};



const INSERTAR = async (e) =>{
  e.preventDefault();

  const metodo = "insertar"
  const url = await fetch("https://thrush-finer-painfully.ngrok-free.app/asistencia_db/controlador/asistenciaControlador.php",
    {
      method: "POST",
      headers:{
        "Content-Type": "application/json",
      },
      body:JSON.stringify({nombre, oficina, rol}),
    }
    );

  const respuesta = await url.json();
  if (respuesta.estado) {
    console.log(respuesta);
    alert("Tu codigo de usuarios es:", respuesta.codigo);

  } else {
   console.log("erro en la consulta", respuesta.estado);
  }
 }; 

 useEffect(() => {

 OBTENERUSUARIOS();
  }, []);



	return(

 <div className="gestion-container">

     <header className="navbar">
        <div className="navbar-left">
          <h2 className="prueba-color">attendance control</h2>
        </div>
        <nav className="navbar-menu">
          <a href="/Dashboard">Inicio</a>
          <a href="/ListarUsuarios"> Gestión de Usuarios </a>
          <a href="/ListarAsistencias">Registros de Asistencia</a>
          <a href="/Reportes">Reportes</a>
        </nav>
<div className="profile">
        <img src="../../sdcsfds.jpg" alt="Foto de perfil" className="profile-pic" onClick={() => setOpen(!open)}/>

        <div className={`dropdown ${open ? "active" : ""}`}>
          <p className="dropdown-name">👤Jeiner morelos</p>
          <p className="dropdown-office">🏢 Oficina: Sistemas</p>
          <button className="logout-btn">Cerrar sesión</button>
        </div>
      </div>
      </header>

      <div className="content">
  <div className="header-section">
    <h2 className="titulo">Gestión de Empleados</h2>
<button className="btn-registrar" onClick={() => setabrir(!abrir)}>
       + Registrar nuevo usuario
      </button>
    </div>

      <div className={`form-wrapper ${abrir ? "show" : ""}`}>
        <form className="register-form" onSubmit={INSERTAR} >
          <h2>Registrar nuevo usuario</h2>
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre completo" />
          <input type="text" value={oficina} onChange={(e) => setOficina(e.target.value)} placeholder="Oficina" />
              <select  value={rol} onChange={(e) => setRol(e.target.value)}  >
                <option value="">Seleccione el rol...</option>
                <option value="empleado">Empleado</option>
                <option value="administrador">Administrador</option>
              </select>
          <button type="submit">Registrar</button>
        </form>
      </div>
  

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
               <th>Id</th>
              <th>Nombre</th>
              <th>Oficina</th>
              <th>Código Único</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuario.map((emp) => (
              <tr key={emp.id_usuario}>
                 <td>{emp.id_usuario}</td>
                <td>{emp.nombre}</td>
                <td>{emp.oficina}</td>
                <td>{emp.codigo}</td>
                <td>
                  <span
                    className={`rol ${emp.rol === "administrador" ? "admin" : "empleado"}`}
                  >
                    {emp.rol}
                  </span>
                </td>
                <td className="acciones">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


    </div> 
    </div>









		)
}

/*import { useState } from "react";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <h2 className="logo">Panel Administrativo</h2>

      <div className="profile">
        <img
          src="/perfil.jpg" // Puedes cambiarlo por la ruta real de tu imagen
          alt="Foto de perfil"
          className="profile-pic"
          onClick={() => setOpen(!open)}
        />

        <div className={`dropdown ${open ? "active" : ""}`}>
          <p className="dropdown-name">👤 Jeiner Morelo</p>
          <p className="dropdown-office">🏢 Oficina: Recursos Humanos</p>
          <button className="logout-btn">Cerrar sesión</button>
        </div>
      </div>
    </header>
  );
}
*/