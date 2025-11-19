import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const Unico = localStorage.getItem("codigo");

export default function Home() {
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



const CONSULTAR = async (e) => {

 e.preventDefault();


    const metodo = "validar"; // método para identificar la acción en PHP

      const url = await fetch("https://8bf238e817a5.ngrok-free.app/asistencia_db/Controlador/usuarioControlador.php", 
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
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h1>Bienvenido al Home</h1>
      <h2> Hola, {usuario.nombre}</h2>
      <p><strong>Oficina:</strong> {usuario.oficina}</p>
      <p><strong>Rol:</strong> {usuario.rol}</p>

      
         <form style={{display: "none"}}>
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

         <button  style={{ marginTop: "1rem" }} onClick={CONSULTAR}>
          Cerrar Session
      </button>

          </div>
  );
}
