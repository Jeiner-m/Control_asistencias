
import React from 'react';
import './AttendanceHistory.css'; // Importa el archivo CSS


export default function Reportes() {

// Datos de ejemplo
const attendanceData = [
  { id: 'EMP001', name: 'Sophia Clark', office: 'Main Office', type: 'Entrada', date: '2024-07-26 08:00 AM' },
  { id: 'EMP002', name: 'Ethan Bennett', office: 'Branch Office', type: 'Salida', date: '2024-07-26 05:00 PM' },
  { id: 'EMP003', name: 'Olivia Carter', office: 'Main Office', type: 'Entrada', date: '2024-07-27 08:30 AM' },
  { id: 'EMP004', name: 'Liam Davis', office: 'Branch Office', type: 'Salida', date: '2024-07-27 05:30 PM' },
  { id: 'EMP005', name: 'Ava Foster', office: 'Main Office', type: 'Entrada', date: '2024-07-28 09:00 AM' },
];


  return (
   <div className="attendance-history-container">
      {/* --- Encabezado --- */}
      <div className="attendance-header">
        <h2 className="header-title">Historial de Asistencias</h2>
        <button className="download-button">
          <svg fill="currentColor" viewBox="0 0 24 24" className="download-icon" height="1em" width="1em">
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"></path>
          </svg>
          Descargar Registros (Excel)
        </button>
      </div>

      {/* --- Filtros --- */}
      <div className="attendance-filters">
        <div className="filter-group">
          <label className="filter-label">Por Fecha</label>
          <div className="filter-input-date">
            <svg viewBox="0 0 24 24" fill="none" className="filter-icon" height="1em" width="1em">
              <path d="M7 4V2M17 4V2M11.5 8H12.5H11.5ZM11.5 12H12.5H11.5ZM11.5 16H12.5H11.5ZM7 8H8H7ZM7 12H8H7ZM7 16H8H7ZM16 8H17H16ZM16 12H17H16ZM16 16H17H16ZM6.2 22H17.8C19 22 20 21 20 19.8V6.2C20 5 19 4 17.8 4H6.2C5 4 4 5 4 6.2V19.8C4 21 5 22 6.2 22Z" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <span className="filter-placeholder">Seleccionar rango de fechas</span>
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-label">Por Empleado</label>
          <div className="filter-input-text">
            <svg viewBox="0 0 24 24" fill="none" className="filter-icon" height="1em" width="1em">
              <path d="M11.5 21a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19ZM22 22l-2-2" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <input type="text" placeholder="Buscar empleado" className="filter-text-input" />
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-label">Por Tipo</label>
          <div className="filter-dropdown">
            <select className="filter-select">
              <option>Entrada/Salida</option>
              <option>Entrada</option>
              <option>Salida</option>
            </select>
            <svg fill="currentColor" viewBox="0 0 24 24" className="dropdown-arrow" height="1em" width="1em">
                <path d="M7 10l5 5 5-5z"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* --- Tabla de Registros --- */}
      <div className="attendance-table-wrapper">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>CÓDIGO DE EMPLEADO prueba</th>
              <th>NOMBRE</th>
              <th>OFICINA</th>
              <th>TIPO DE REGISTRO</th>
              <th>FECHA Y HORA</th>
              <th>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {attendanceData.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.name}</td>
                <td>{record.office}</td>
                <td>
                  <span className={`status-badge ${record.type.toLowerCase()}`}>{record.type}</span>
                </td>
                <td>{record.date}</td>
                <td>
                  <button className="delete-button">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="delete-icon" height="1em" width="1em">
                      <path d="M17 6h5v2h-2v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8H2V6h5V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3zm-7 4v7h2v-7h-2zm4 0v7h2v-7h-2zM9 4v2h6V4H9z"></path>
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Paginación --- */}
      <div className="attendance-pagination">
        <span className="pagination-info">Showing 1-5 of 100</span>
        <div className="pagination-controls">
          <button className="page-button" disabled>&lt;</button>
          <button className="page-button active">1</button>
          <button className="page-button">2</button>
          <button className="page-button">3</button>
          <span className="pagination-dots">...</span>
          <button className="page-button">10</button>
          <button className="page-button">&gt;</button>
        </div>
      </div>
    </div>
  )
}












