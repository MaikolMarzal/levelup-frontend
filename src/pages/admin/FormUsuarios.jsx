import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import SidebarAdmin from "../../components/SidebarAdmin";
import { apiFetch } from "../../services/api";

export default function FormUsuarios() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    correo: "",
    password: "",
    rol: "CLIENTE",
  });
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (!id) return;
    const cargarUsuario = async () => {
      try {
        const u = await apiFetch(`/usuarios/${id}`);
        setForm({
          nombre: u.nombre ?? "",
          apellidos: u.apellidos ?? "",
          correo: u.correo ?? "",
          password: "",
          rol: u.rol ?? "CLIENTE",
        });
      } catch (err) {
        setError(err.message);
      }
    };
    cargarUsuario();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setEnviando(true);
    try {
      const cuerpo = {
        nombre: form.nombre.trim(),
        apellidos: form.apellidos.trim(),
        correo: form.correo.trim(),
        rol: form.rol,
        ...(form.password ? { password: form.password } : {}),
      };

      if (id) {
        await apiFetch(`/usuarios/${id}`, { metodo: "PUT", cuerpo });
      } else {
        await apiFetch("/usuarios", { metodo: "POST", cuerpo });
      }
      navigate("/admin/usuarios");
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <SidebarAdmin />

        <main className="col-md-10 p-4 bg-light">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>{id ? "Editar Usuario" : "Nuevo Usuario"}</h1>
            <Link to="/admin/usuarios" className="btn btn-secondary">
              Volver a Usuarios
            </Link>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="card shadow-sm" style={{ maxWidth: 640 }}>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Nombre</label>
                    <input
                      type="text"
                      name="nombre"
                      className="form-control"
                      value={form.nombre}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Apellidos</label>
                    <input
                      type="text"
                      name="apellidos"
                      className="form-control"
                      value={form.apellidos}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Correo</label>
                  <input
                    type="email"
                    name="correo"
                    className="form-control"
                    value={form.correo}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Contraseña {id && <small className="text-muted">(opcional)</small>}
                    </label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      value={form.password}
                      onChange={handleChange}
                      required={!id}
                      minLength={6}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Rol</label>
                    <select
                      name="rol"
                      className="form-select"
                      value={form.rol}
                      onChange={handleChange}
                    >
                      <option value="CLIENTE">CLIENTE</option>
                      <option value="ADMINISTRADOR">ADMINISTRADOR</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" disabled={enviando}>
                  {enviando ? "Guardando..." : id ? "Actualizar Usuario" : "Crear Usuario"}
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}