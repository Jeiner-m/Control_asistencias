import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";


export default function Login() {
   const [usuarios, setUsuarios] = useState([]);
  const [codigo, setCodigo] = useState("");
  const navigate = useNavigate();

   
   useEffect(() => {
    
    const usuatioGuardado = localStorage.getItem("usuario");
    if (usuatioGuardado) {
      const usuario = JSON.parse(usuatioGuardado);
      if (usuario.rol === "administrador") {
         navigate("/dashboard");
      }else{
        navigate("/Home");
      }
      
    }

   }, [navigate]);
  





  const ENVIARDATOS = async (e) => {
    e.preventDefault();


    const metodo = "validar"; // método para identificar la acción en PHP

      const url = await fetch("https://thrush-finer-painfully.ngrok-free.app/asistencia_db/controlador/usuarioControlador.php", 
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ codigo, metodo }),
      });
    
      localStorage.setItem("codigo", codigo);
     
      const respuesta = await url.json();
      if (respuesta.estado) {
        
        const usuario = respuesta.usuario; localStorage.setItem("usuario", JSON.stringify(usuario));


      if (usuario.rol === "administrador") {

         navigate("/dashboard")
      }else{
    
         navigate("/Home")
      }
  
  }else {

       console.log("error en la consulta", respuesta.estado);
      }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="icon-container">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="icon"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"
            />
          </svg>
        </div>

        <h1 className="title">Sistema de Control de Asistencia</h1>
        <p className="subtitle">Bienvenido, por favor ingrese su código.</p>

        <form onSubmit={ENVIARDATOS}>
          <input
            type="text"
            placeholder="Código de Empleado"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            className="input"
          />
          <button type="submit" className="button">
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}
