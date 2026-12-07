import { Outlet, Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useAuth } from '../../context/AuthContext'; 

export default function TiendaLayout() {
  const { usuario } = useAuth();
  const esAdmin = usuario?.rol === 'ADMINISTRADOR';

  return (
    <>
      <Navbar />
      <main className="min-vh-100">
        <Outlet />
      </main>
      <Footer />

      {/* ---> NUEVO: Botón Flotante que solo aparece si esAdmin es true */}
      {esAdmin && (
        <Link 
          to="/admin" 
          className="btn btn-warning rounded-circle shadow-lg d-flex justify-content-center align-items-center"
          style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: '60px',
            height: '60px',
            zIndex: 1050,
            fontSize: '24px',
            border: '2px solid #000',
            textDecoration: 'none'
          }}
          title="Ir al Panel de Administración"
        >
          ⚙️
        </Link>
      )}
    </>
  );
}