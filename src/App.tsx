import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './vistas/Login';
import TablaProductos from './vistas/TablaProductos';
import FormularioProducto from './vistas/FormularioProducto';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta por defecto: muestra el Login */}
        <Route path="/" element={<Login />} />
        
        {/* Ruta para la tabla de productos */}
        <Route path="/productos" element={<TablaProductos />} />

        <Route path="/alta-producto" element={<FormularioProducto />} />
        
        {/* Si el usuario escribe cualquier otra URL que no existe, se va pa' al Login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App
