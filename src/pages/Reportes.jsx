import React, { useState } from "react";
import "./Prueba.css";



export default function Reportes() {
   const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);



  return (
   <div className="attendance-container">
      {/* Sidebar */}
<aside className="sidebar">
        <h2 className="logo"> Reportes</h2>
        <ul className="menu">
          <li> <a href="/Dashboard">  <i className="icon">🏠</i> Inicio </a> </li>
          <li> <a href="/ListarUsuarios">  <i className="icon">👥</i> Gestión de Usuarios </a> </li>
          <li className="active"> <a href="/ListarAsistencias">  <i className="icon">📋</i> Registros de Asistencia </a> </li>
          <li> <a href="/Reportes">  <i className="icon">📊</i> Gestión de Asistencia </a> </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div></div>
          <div className="profile-section">
            <span className="bell">🔔</span>
            <div className="profile" onClick={toggleMenu}>
              <img
                src="../../sdcsfds.jpg"
                alt="profile"
                className="profile-img"
              />
              {menuOpen && (
                <div className="dropdown-menu">
                  <p className="name">Sophia Clark</p>
                  <p className="office">Main Office</p>
                  <button className="logout">Cerrar sesión</button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Title */}
        <h1 className="title">
          Gestion de <span>Asistencias</span>
        </h1>

        {/* Filters */}
        <div className="filters">
          <input type="date" className="input" />
          <input type="text" placeholder="Buscar empleado" className="input" />
          <select className="input">
            <option>Entrada/Salida</option>
            <option>Entrada</option>
            <option>Salida</option>
          </select>
          <button className="btn-download">⬇ Descargar Registros (Excel)</button>
        </div>

        {/* Table */}
        <div className="table-container">
          <table className="table">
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
              <tr>
                <td>EMP001</td>
                <td>Sophia Clark</td>
                <td>Main Office</td>
                <td><span className="badge entrada">Entrada</span></td>
                <td>2024-07-26 08:00 AM</td>
                <td>🗑️</td>
              </tr>
              <tr>
                <td>EMP002</td>
                <td>Ethan Bennett</td>
                <td>Branch Office</td>
                <td><span className="badge salida">Salida</span></td>
                <td>2024-07-26 05:00 PM</td>
                <td>🗑️</td>
              </tr>
              <tr>
                <td>EMP003</td>
                <td>Olivia Carter</td>
                <td>Main Office</td>
                <td><span className="badge entrada">Entrada</span></td>
                <td>2024-07-27 08:30 AM</td>
                <td>🗑️</td>
              </tr>
              <tr>
                <td>EMP004</td>
                <td>Liam Davis</td>
                <td>Branch Office</td>
                <td><span className="badge salida">Salida</span></td>
                <td>2024-07-27 05:30 PM</td>
                <td>🗑️</td>
              </tr>
              <tr>
                <td>EMP005</td>
                <td>Ava Foster</td>
                <td>Main Office</td>
                <td><span className="badge entrada">Entrada</span></td>
                <td>2024-07-28 09:00 AM</td>
                <td>🗑️</td>
              </tr>
            </tbody>
          </table>

          {/* Pagination */}
          <div className="pagination">
            <p>Showing 1–5 of 100</p>
            <div className="pages">
              <button className="page active">1</button>
              <button className="page">2</button>
              <button className="page">3</button>
              <button className="page">...</button>
              <button className="page">10</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}












