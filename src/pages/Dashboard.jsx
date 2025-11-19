import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";
const Unico = localStorage.getItem("codigo");

export default function Dashboard() {
  const [usuario, setUsuario] = useState(null);
       const [codigo, setCodigo] = useState(Unico);
  const navigate = useNavigate();




  useEffect(() => {

    // Recuperar usuario del localStorage
    const datosGuardados = localStorage.getItem("usuario");

    if (datosGuardados) {
      setUsuario(JSON.parse(datosGuardados)); // convertir de JSON a objeto JS
    } else {
      navigate("/login"); // si no hay sesión, redirige
    }

  }, [navigate]);




  const CERRAR = async (e) => {
 e.preventDefault();

    const metodo = "validar"; // método para identificar la acción en PHP
    const url = await fetch("http://localhost/asistencia_db/Controlador/usuarioControlador.php", 
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ codigo, metodo }),
      });
     
      const respuesta = await url.json();
      if (respuesta.estado) {

    localStorage.removeItem("usuario");
    navigate("/login");
    
     }else {
    console.log("error en la consulta", respuesta.estado);
     }
    };


 
  if (!usuario) return <h2>Cargando información...</h2>;

  return (

    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Control de <br />Asistencia</h2>
        <nav>
          <ul>
            <li className="active">
            <a href="/Home">  <i className="icon">🏠</i> Inicio </a> 
            </li>
            <li>
               <a href="/ListarUsuarios">   <i className="icon">👥</i> Gestión de Usuarios </a>
            </li>
            <li>
              <a href="/ListarAsistencias">   <i className="icon">🕒</i> Registros de Asistencia </a>
            </li>
          <li>
              <a href="/Reportes">  <i className="icon">📊</i> Gestión de Asistencia < /a> 
            </li> 
            <li>
             <button onClick={CERRAR} style={{ marginTop: "1rem" }}>
        Cerrar sesión
      </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <h1 className="main-title">Panel de Control</h1>

        <hr className="linea-horizontal" />


        {/* Cards Section */}
        <div className="cards">
          <div className="card">
            <p>Asistencia del Día</p>
            <h2>85%</h2>
          </div>
          <div className="card">
            <p>Total de Empleados</p>
            <h2>150</h2>
          </div>
          <div className="card">
            <p>Ausencias</p>
            <h2>15</h2>
          </div>
        </div>

        {/* Lower Section */}
        <div className="charts">
          <div className="chart">
            <h3>Asistencia Semanal</h3>
            <p className="porcentaje">78% <span className="positivo">+5%</span></p>
            <p className="detalle">Semana Actual</p>
            <div className="dias">
              <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span>
            </div>
          </div>

          <div className="chart">
            <h3>Tendencia de Asistencia Mensual</h3>
            <p className="porcentaje">82% <span className="negativo">-2%</span></p>
            <p className="detalle">Últimos 6 Meses</p>
            <div className="grafico"></div>
          </div>
        </div>
      </main>
    </div>
  
  );
}


/*
<div style={{ textAlign: "center", marginTop: "3rem" }}>
      <div>
        
        <nav>
         <h1>Panel de control</h1>
      <h2> Hola, {usuario.nombre}</h2>
       <p><strong>Oficina:</strong> {usuario.oficina}</p>


      <button onClick={cerrarSesion} style={{ marginTop: "1rem" }}>
        Cerrar sesión
      </button>
      </nav>
      </div>
 
     
     <aside>
       <h2>Control de asistencia</h2>


      <div>
        <ul>
          <li><a href="/Dashboard">Inicio</a></li>
          <li><a href="/ListarUsuarios">Gestion de usuarios</a></li>
          <li><a href="/ListarAsistencias">Gestion de asistencia</a></li>
          <li><a href="/Reportes">Reportes</a></li>
        </ul>
      </div>

     </aside>
     

   
    </div>
*/


