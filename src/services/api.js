// src/services/api.js
const API_URL = "http://localhost:8080/api";

const CLAVE_TOKEN = "token";
const CLAVE_USUARIO = "usuario";

// Sesión guardada en el navegador 
export const guardarSesion = (token, usuario) => {
  localStorage.setItem(CLAVE_TOKEN, token);
  localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
};

export const borrarSesion = () => {
  localStorage.removeItem(CLAVE_TOKEN);
  localStorage.removeItem(CLAVE_USUARIO);
};

export const obtenerToken = () => localStorage.getItem(CLAVE_TOKEN);

export const obtenerUsuarioGuardado = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_USUARIO));
  } catch {
    return null;
  }
};

export const tokenVigente = (token) => {
  if (!token) return false;
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

const mensajePorEstado = (estado) => {
  switch (estado) {
    case 400: return "Datos inválidos, revisa el formulario";
    case 401: return "Debes iniciar sesión";
    case 403: return "No tienes permisos para esta acción";
    case 404: return "No se encontró el registro";
    case 409: return "El registro ya existe";
    default:  return "Error del servidor";
  }
};

export async function apiFetch(ruta, { metodo = "GET", cuerpo, conToken = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = obtenerToken();
  if (conToken && token) headers.Authorization = `Bearer ${token}`;

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method: metodo,
      headers,
      body: cuerpo ? JSON.stringify(cuerpo) : undefined,
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor");
  }

  if (respuesta.status === 204) return null;
  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    
    if (respuesta.status === 401 && conToken && token) {
      borrarSesion();
      window.dispatchEvent(new Event("sesion-expirada"));
    }
    const mensaje = datos?.message;
    if (!mensaje || mensaje.startsWith("Validation failed")) {
      throw new Error(mensajePorEstado(respuesta.status));
    }
    throw new Error(mensaje);
  }
  return datos;
}