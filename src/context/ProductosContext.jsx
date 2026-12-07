import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { apiFetch } from "../services/api";

const ProductosContext = createContext(null);

export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // GET 
  const cargar = useCallback(async () => {
    try {
      const datos = await apiFetch("/productos", { conToken: false });
      setProductos(datos);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  // DELETE 
  const eliminarProducto = async (codigo) => {
    const producto = productos.find((p) => p.codigo === codigo);
    if (!producto) return;
    await apiFetch(`/productos/${producto.id}`, { metodo: "DELETE" });
    await cargar();
  };

  // POST 
  const guardarProducto = async (datos, { editar = false } = {}) => {
    const cuerpo = {
      codigo: datos.codigo,
      nombre: datos.nombre,
      categoria: datos.categoria,
      descripcion: datos.descripcion,
      precio: datos.precio,
      imagen: datos.imagen,
      stock: datos.stock ?? 0,
    };

    if (editar) {
      const existente = productos.find((p) => p.codigo === datos.codigo);
      if (!existente) throw new Error("No se encontró el producto a editar");
      await apiFetch(`/productos/${existente.id}`, { metodo: "PUT", cuerpo });
    } else {
      await apiFetch("/productos", { metodo: "POST", cuerpo });
    }
    await cargar();
  };

  return (
    <ProductosContext.Provider
      value={{ productos, cargando, error, recargar: cargar, eliminarProducto, guardarProducto }}
    >
      {children}
    </ProductosContext.Provider>
  );
}

export const useProductos = () => useContext(ProductosContext);