// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import './App.css';


// IMPORTACIÓN DE CONTEXTOS Y VISTAS

// Importamos useAuth para proteger las rutas
import { useAuth } from './context/AuthContext';

import TiendaLayout from './components/tienda/TiendaLayout.jsx';
import Home from './pages/tienda/Home';
import Productos from './pages/tienda/Productos';
import DetalleProducto from './pages/tienda/DetalleProducto';
import Carrito from './pages/tienda/Carrito';

import Blog from "./pages/tienda/Blog";
import DetalleBlog from "./pages/tienda/DetallesBlog";
import Login from "./pages/tienda/Login";
import Registro from "./pages/tienda/Registro";

// Vistas Privadas 
import Dashboard from './pages/admin/Dashboard';
import AdminProductos from './pages/admin/AdminProductos';
import FormProductos from './pages/admin/FormProductos';
import AdminUsuarios from './pages/admin/AdminUsuarios';
import FormUsuarios from './pages/admin/FormUsuarios';


// FUNCIÓN DE SEGURIDAD 

const RutaProtegida = ({ children, roles = ['ADMINISTRADOR'] }) => {
  const { usuario } = useAuth();

  if (!usuario) return <Navigate to="/login" replace />;
  if (!roles.includes(usuario.rol)) return <Navigate to="/" replace />;

  return children;
};

// COMPONENTE PRINCIPAL

function App() {
  return (
    <Router>
      <Routes>
        
        {/* -----------------------------------------
            ZONA PÚBLICA 
            ----------------------------------------- */}
        <Route element={<TiendaLayout />}>
          <Route path="/blogs" element={<Blog />} />
          <Route path="/blogs/:id" element={<DetalleBlog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto/:codigo" element={<DetalleProducto />} />
          <Route path="/carrito" element={<Carrito />} />
        </Route>

        {/* -----------------------------------------
            ZONA PRIVADA 
            ----------------------------------------- */}
        <Route path="/admin" element={ <RutaProtegida><Dashboard /></RutaProtegida> } />
        <Route path="/admin/productos" element={ <RutaProtegida><AdminProductos /></RutaProtegida> } />
        <Route path="/admin/productos/nuevo" element={ <RutaProtegida><FormProductos /></RutaProtegida> } />
        <Route path="/admin/productos/editar/:id" element={ <RutaProtegida><FormProductos /></RutaProtegida> } />

        <Route path="/admin/usuarios" element={ <RutaProtegida><AdminUsuarios /></RutaProtegida> } />
        <Route path="/admin/usuarios/nuevo" element={ <RutaProtegida><FormUsuarios /></RutaProtegida> } />
        <Route path="/admin/usuarios/editar/:id" element={ <RutaProtegida><FormUsuarios /></RutaProtegida> } />

        {/* -----------------------------------------
            RUTA DE ERROR 404
            ----------------------------------------- */}
        <Route path="*" element={
          <div className="container mt-5 text-center text-white">
            <h2 className="text-danger">Error 404</h2>
            <p>La página que buscas no existe en Level-Up Gamer.</p>
          </div>
        } />

      </Routes>
    </Router>
  );
}

export default App;