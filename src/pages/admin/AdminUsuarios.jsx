import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SidebarAdmin from "../../components/SidebarAdmin";
import { apiFetch } from "../../services/api";

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarUsuarios = async () => {
    try {
      setCargando(true);
      const datos = await apiFetch("/usuarios");
      setUsuarios(datos);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const confirmarEliminacion = async (id, nombre) => {
    if (!window.confirm(`¿Estás seguro de eliminar al usuario "${nombre}"?`)) return;
    try {
      await apiFetch(`/usuarios/${id}`, { metodo: "DELETE" });
      await cargarUsuarios();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <SidebarAdmin />

        <main className="col-md-10 p-4 bg-light">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>Gestión de Usuarios</h1>
            <Link to="/admin/usuarios/nuevo" className="btn btn-primary">
              + Nuevo Usuario
            </Link>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          {cargando ? (
            <div className="text-center my-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : (
            <div className="card shadow-sm">
              <div className="card-body table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Apellidos</th>
                      <th>Correo</th>
                      <th>Rol</th>
                      <th className="text-end">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usuarios.map((u) => (
                      <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.nombre}</td>
                        <td>{u.apellidos || "-"}</td>
                        <td>{u.correo}</td>
                        <td>
                          <span
                            className={`badge ${
                              u.rol === "ADMINISTRADOR" ? "bg-danger" : "bg-secondary"
                            }`}
                          >
                            {u.rol}
                          </span>
                        </td>
                        <td className="text-end">
                          <Link
                            to={`/admin/usuarios/editar/${u.id}`}
                            className="btn btn-sm btn-warning me-2"
                          >
                            Editar
                          </Link>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => confirmarEliminacion(u.id, u.nombre)}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                    {usuarios.length === 0 && (
                      <tr>
                        <td colSpan="6" className="text-center text-muted py-4">
                          No hay usuarios registrados.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}