import { useEffect, useState } from "react";
import "./ListarAsistencias.css";

export default function ListarAsistnecias() {
  const [asistencias, setAsistnecias] = useState([]);


const obtenerAsistnecias = async () =>{
  const url = await fetch("https://thrush-finer-painfully.ngrok-free.app/asistencia_db/controlador/asistenciaControlador.php");
  const respuesta = await url.json();
setAsistnecias(respuesta.Mensaje);

};

 useEffect(() => {

 obtenerAsistnecias();
  }, []);

	return(

     <div className="layout">
      {/* Barra lateral */}
      <aside className="sidebar">
        <h2 className="logo">🌟 Attendance</h2>
        <ul className="menu">
          <li> <a href="/Dashboard">  <i className="icon">🏠</i> Inicio </a> </li>
          <li> <a href="/ListarUsuarios">  <i className="icon">👥</i> Gestión de Usuarios </a> </li>
          <li className="active"> <a href="/ListarAsistencias">  <i className="icon">📋</i> Registros de Asistencia </a> </li>
          <li> <a href="/Reportes">  <i className="icon">📊</i> Gestión de Asistencia </a> </li>
        </ul>
      </aside>

      {/* Contenedor principal */}
      <main className="main-content">
        {/* Barra superior */}
        <header className="topbar">
          <div></div>
          <div className="user-profile">
            <i className="bell">🔔</i>
            <img
              src="../../sdcsfds.jpg"
              alt="User"
              className="user-avatar"
            />
          </div>
        </header>

        {/* Contenido central */}
        <section className="content">
          <div className="header-section">
            <h1>Historial de <span>Asistencias</span></h1>
            <button className="btn-descargar">⬇ Descargar Registros (Excel)</button>
          </div>

          {/* Filtros */}
          <div className="filtros">
            <div className="filtro">
              <label>Por Fecha</label>
              <input type="date" />
            </div>
            <div className="filtro">
              <label>Por Empleado</label>
              <input type="text" placeholder="Buscar empleado" />
            </div>
            <div className="filtro">
              <label>Por Tipo</label>
              <select>
                <option>Entrada/Salida</option>
              </select>
            </div>
          </div>

          {/* Tabla */}
          <table className="tabla">
            <thead>
              <tr>
                <th>CÓDIGO DE EMPLEADO</th>
                <th>NOMBRE</th>
                <th>OFICINA</th>
                <th>TIPO DE REGISTRO</th>
                <th>FECHA Y HORA</th>
                <th>ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {asistencias.map((item, id_asistencias) => (
                <tr key={id_asistencias}>
                  <td>{item.id_asistencias}</td>
                  <td>{item.usuario_id}</td>
                  <td>{item.fecha_entrada}</td>
                   <td>{item.fecha_salida}</td> 
                  <td>
                    <span className={`estado ${item.estado.toLowerCase()}`}>
                      {item.tipo}
                    </span>
                  </td>
                  <td>{item.fecha}</td>
                  <td><button className="btn-eliminar">🗑️</button></td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="paginacion">Mostrando 1–5 de 100</p>
        </section>
      </main>
    </div>

		)
}


