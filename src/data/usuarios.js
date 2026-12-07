const CLAVE = "usuarios";

function leer() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch {
    return [];
  }
}

function guardar(lista) {
  localStorage.setItem(CLAVE, JSON.stringify(lista));
}

export function obtenerUsuarios() {
  return leer();
}

export function obtenerUsuarioPorCorreo(correo) {
  return leer().find((u) => u.correo.toLowerCase() === correo.toLowerCase());
}

export function crearUsuario({ run, nombre, apellidos, correo, password, region, rol = "Cliente" }) {
  if (obtenerUsuarioPorCorreo(correo)) {
    throw new Error("Ese correo ya está registrado");
  }
  const usuario = { id: Date.now(), run, nombre, apellidos, correo, password, region, rol };
  guardar([...leer(), usuario]);
  return usuario;
}

// UPDATE
export function actualizarUsuario(id, cambios) {
  const lista = leer().map((u) => (u.id === id ? { ...u, ...cambios } : u));
  guardar(lista);
  return lista.find((u) => u.id === id);
}

// DELETE
export function eliminarUsuario(id) {
  guardar(leer().filter((u) => u.id !== id));
}