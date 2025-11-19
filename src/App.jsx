import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import ListarUsuarios from "./pages/ListarUsuarios";
import ListarAsistnecias from "./pages/ListarAsistencias";
import Reportes from "./pages/Reportes";
import PrivateRoute from "./pages/PrivateRoute";

export default function App() {
  return (
      <Routes>
        {/* RUTA DE LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* RUTA PROTEGIDA */}
 <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

         <Route
          path="/Home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />


        <Route
          path="/ListarUsuarios"
          element={
            <PrivateRoute>
              <ListarUsuarios />
            </PrivateRoute>
          }
        />



  <Route
          path="/ListarAsistencias"
          element={
            <PrivateRoute>
              <ListarAsistnecias />
            </PrivateRoute>
          }
        />
  <Route
          path="Reportes"
          element={
            <PrivateRoute>
              <Reportes />
            </PrivateRoute>
          }
        />

        {/* SI EL USUARIO ENTRA A UNA RUTA DESCONOCIDA */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
  );
}

