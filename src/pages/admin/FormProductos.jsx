import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import SidebarAdmin from '../../components/SidebarAdmin';
import { useProductos } from '../../context/ProductosContext';

const CATEGORIAS_BASE = [
    'Juegos de Mesa',
    'Accesorios',
    'Consolas',
    'Computadores Gamers',
    'Sillas Gamers',
    'Mouse',
    'Mousepad',
    'Poleras Personalizadas',
];

const FormProductos = () => {
    const { productos, guardarProducto } = useProductos();
    const navigate = useNavigate();
    const { id } = useParams(); 

    const [producto, setProducto] = useState({
        codigo: '',
        nombre: '',
        categoria: '',
        precio: '',
        stock: 10,
        imagen: 'https://placehold.co/400x300/111111/39FF14?text=Nuevo+Producto',
        descripcion: ''
    });
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    const categorias = [...new Set([...CATEGORIAS_BASE, ...productos.map((p) => p.categoria)])];

    useEffect(() => {
        if (id) {
            const productoAEditar = productos.find((p) => p.codigo === id);
            if (productoAEditar) {
                setProducto({ ...productoAEditar, descripcion: productoAEditar.descripcion ?? '', imagen: productoAEditar.imagen ?? '' });
            }
        }
    }, [id, productos]);

    const handleChange = (e) => {
        setProducto({
            ...producto,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setEnviando(true);
        try {
            await guardarProducto(
                { ...producto, precio: Number(producto.precio), stock: Number(producto.stock) },
                { editar: Boolean(id) }
            );
            navigate('/admin/productos');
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
                        <h1>{id ? 'Editar Producto' : 'Nuevo Producto'}</h1>
                        <Link to="/admin/productos" className="btn btn-secondary">Volver al Inventario</Link>
                    </div>

                    {error && <div className="alert alert-danger">{error}</div>}

                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-4 mb-3">
                                        <label className="form-label">Código del Producto</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="codigo"
                                            value={producto.codigo}
                                            onChange={handleChange}
                                            disabled={id ? true : false}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-8 mb-3">
                                        <label className="form-label">Nombre del Producto</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="nombre"
                                            value={producto.nombre}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label className="form-label">Categoría</label>
                                        <select
                                            className="form-select"
                                            name="categoria"
                                            value={producto.categoria}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Seleccione...</option>
                                            {categorias.map((c) => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label className="form-label">Precio ($)</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            name="precio"
                                            value={producto.precio}
                                            onChange={handleChange}
                                            min="1"
                                            required
                                        />
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label className="form-label">Stock</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            name="stock"
                                            value={producto.stock}
                                            onChange={handleChange}
                                            min="0"
                                            required
                                        />
                                    </div>
                                    <div className="col-md-12 mb-3">
                                        <label className="form-label">Descripción</label>
                                        <textarea
                                            className="form-control"
                                            name="descripcion"
                                            rows="3"
                                            value={producto.descripcion}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-12 mb-3">
                                        <label className="form-label">URL de la Imagen</label>
                                        <input
                                            type="url"
                                            className="form-control"
                                            name="imagen"
                                            value={producto.imagen}
                                            onChange={handleChange}
                                            placeholder="https://..."
                                        />
                                    </div>
                                </div>
                                <div className="text-end mt-3">
                                    <button type="submit" className="btn btn-primary px-5" disabled={enviando}>
                                        {enviando ? 'Guardando...' : id ? 'Actualizar Producto' : 'Guardar Producto'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default FormProductos;