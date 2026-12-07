import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  apiFetch,
  borrarSesion,
  guardarSesion,
  obtenerToken,
  obtenerUsuarioGuardado,
  tokenVigente,
} from "../services/api";

const AuthContext = createContext(null);

const RENOVAR_CADA_MS = 20 * 60 * 1000; // 20 minutos

function leerSesionInicial() {
  if (tokenVigente(obtenerToken())) return obtenerUsuarioGuardado();
  borrarSesion();
  return null;
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerSesionInicial);

  const logout = useCallback(() => {
    borrarSesion();
    setUsuario(null);
  }, []);

  const login = async (correo, password) => {
    const { token, usuario: datos } = await apiFetch("/auth/login", {
      metodo: "POST",
      cuerpo: { correo, password },
      conToken: false,
    });
    guardarSesion(token, datos);
    setUsuario(datos);
    return datos;
  };

  const registrar = (datos) =>
    apiFetch("/auth/registro", { metodo: "POST", cuerpo: datos, conToken: false });

  useEffect(() => {
    window.addEventListener("sesion-expirada", logout);
    return () => window.removeEventListener("sesion-expirada", logout);
  }, [logout]);

  useEffect(() => {
    if (!usuario) return;
    const renovar = async () => {
      try {
        const { token, usuario: actualizado } = await apiFetch("/auth/refresh", { metodo: "POST" });
        guardarSesion(token, actualizado);
        setUsuario(actualizado);
      } catch {
        // Si fue un 401
      }
    };
    renovar();
    const id = setInterval(renovar, RENOVAR_CADA_MS);
    return () => clearInterval(id);
  }, [usuario?.id]);

  const esAdmin = usuario?.rol === "ADMINISTRADOR";

  return (
    <AuthContext.Provider value={{ usuario, esAdmin, login, registrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}