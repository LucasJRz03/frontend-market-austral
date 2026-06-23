import React, { useState, useEffect } from 'react';
import imagenPorDefecto from '../data/fotos-productos/default.png';
import { PRODUCTOS_INICIALES } from '../data/productosMock';
import type { Productos } from '../data/productosMock';
import { Search, Plus, X } from 'lucide-react';
import { USUARIO_ADMIN } from '../data/usuarioMock'; 
import Header from '../componentes/header';
import Footer from '../componentes/footer'; 
import { useNavigate } from 'react-router-dom';
import ModalEditar from '../componentes/ModalEditar';
import ModalExito from '../componentes/ModalExito'; 


const TablaProductos: React.FC = () => {
  const navigate = useNavigate();

  const [productos, setProductos] = useState<Productos[]>(() => {
    const productosGuardados = localStorage.getItem('market_productos');
    if (productosGuardados) {
      return JSON.parse(productosGuardados);
    }
    // Si no hay nada, guarda los del mock inicial
    localStorage.setItem('market_productos', JSON.stringify(PRODUCTOS_INICIALES));
    return PRODUCTOS_INICIALES;
  });

  useEffect(() => {
    localStorage.setItem('market_productos', JSON.stringify(productos));
  }, [productos]);
  
  const [busqueda, setBusqueda] = useState('');

  const [isModalExitoOpen, setIsModalExitoOpen] = useState(false)
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState<Productos | null>(null);

  const productosFiltrados = productos.filter((prod) =>
    prod.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    prod.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );
  
  const eliminarProducto = (id: number) => {
    const nuevaLista = productos.filter(prod => prod.id !== id);
    setProductos(nuevaLista);
  };

  const obtenerEstiloEstado = (estado: string) => {
    switch (estado) {
      case 'Activo':
        return 'bg-estado-activo text-texto-activo';
      case 'Inactivo':
        return 'bg-estado-inactivo text-texto-inactivo';
      case 'Pendiente':
        return 'bg-estado-pendiente text-texto-pendiente';
      default:
        return 'bg-estado-pendiente text-texto-pendiente'; // por si acaso, ver después.
    }
  };

  // función pa abrir el modal
  const abrirModalEdicion = (producto: Productos) => {
    setProductoSeleccionado(producto);
    setIsEditModalOpen(true);
  };

  // función para guardar los cambios de edición
  const handleGuardarEdicion = (productoEditado: Productos) => {
    const nuevaLista = productos.map(p => 
      p.id === productoEditado.id ? productoEditado : p
    );
    setProductos(nuevaLista);
    setIsEditModalOpen(false);
    setProductoSeleccionado(null);
    setIsModalExitoOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-fondo font-abeezee">
      
      {/* Usa el componente Header y le pasa el usuario admin */}
      <Header usuario={USUARIO_ADMIN} />

      <main className="flex-grow p-8">
        <div className="mb-8 max-w-7xl mx-auto">
          <h1 className="font-besley text-3xl font-bold text-texto1 underline mb-6 tracking-[0.05em]">
            Tabla de Productos
          </h1>
          
         {/* Contenedor Flex: En celular es columna (flex-col), en tablet/PC es fila (md:flex-row) y siempre tiene un gap de separación */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            {/* Input del buscador con icono (En celular ocupa el 100% del ancho, en PC ocupa 72) */}
            <div className="relative w-full md:w-72">
              <input 
                type="text" 
                placeholder="Buscar producto/categoria..." 
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-texto2 rounded bg-fondo-input text-texto1 focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario tracking-[0.05em]"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-complementario" size={20} />
            </div>
            
            {/* Botón Añadir (En celular ocupa el 100% del ancho para ser fácil de tocar, en PC se adapta a su contenido) */}
            <button 
              onClick={() => navigate('/alta-producto')}
              className="w-full md:w-auto bg-green-400 text-green-900 font-bold px-4 py-2 rounded shadow flex items-center justify-center gap-2 hover:bg-green-500 transition-colors tracking-[0.05em]"
            >
              <Plus size={20} strokeWidth={3} />
              Añadir nuevo producto
            </button>
            
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          {productosFiltrados.length === 0 ? (
            <div className="bg-primario text-white p-10 max-w-xl mx-auto flex flex-col items-center justify-center rounded-xl shadow-lg mt-8">
            {/* Icono de la X proporcionado */}
            <div className="w-16 h-16 rounded-full border-2 border-complementario bg-complementario/10 flex items-center justify-center mb-5">
              <X className="text-complementario" size={32} strokeWidth={2} />
            </div>
            
            {/* Título (text-2xl) */}
            <h2 className="font-besley text-2xl font-bold text-center mb-2 tracking-[0.05em]">
              No se encontraron productos
            </h2>
            
            {/* Texto descriptivo dinámico */}
            <p className="font-abeezee text-texto2 text-center text-sm max-w-sm tracking-[0.05em]">
              {busqueda 
                ? `No hay resultados en la base de datos que coincidan con la búsqueda "${busqueda}".` 
                : "Actualmente la base de datos se encuentra vacía. Podés empezar añadiendo un nuevo producto."}
            </p>
          </div>
          ) : (
            <div className="overflow-x-auto shadow-md">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead className="bg-secundario text-white font-besley text-xs tracking-widest uppercase">
                  <tr>
                    <th className="px-6 py-4 font-medium">MINIATURA</th>
                    <th className="px-6 py-4 font-medium">NOMBRE</th>
                    <th className="px-6 py-4 font-medium">CATEGORIA</th>
                    {/* Alineados a la derecha */}
                    <th className="px-6 py-4 pr-8 font-medium text-right">PRECIO</th>
                    <th className="px-6 py-4 pr-8 font-medium text-right">STOCK</th>
                    <th className="px-6 py-4 font-medium text-center">ESTADO</th>
                    <th className="px-6 py-4 font-medium text-center">ACCIONES</th>
                  </tr>
                </thead>
                
                <tbody className="bg-tabla-fondo divide-y divide-texto2">
                  {productosFiltrados.map((prod) => (
                    <tr key={prod.id} className="hover:bg-gray-200 transition-colors">
                      <td className="px-6 py-3">
                        <div className="w-20 h-12 bg-fondo rounded flex items-center justify-center overflow-hidden">
                          <img 
                            src={prod.miniatura || imagenPorDefecto} 
                            alt={prod.nombre} 
                            className="object-contain w-full h-full p-1"
                            onError={(e) => {
                            e.currentTarget.onerror = null; 
                            e.currentTarget.src = imagenPorDefecto;
                            }}
                          />
                        </div>
                      </td>
                      <td className="px-6 py-3 font-semibold text-texto1">
                        {prod.nombre}
                      </td>
                      <td className="px-6 py-3 font-semibold text-texto1 text-sm">
                        {prod.categoria}
                      </td>
                      
                      {/* Alineados a la derecha */}
                      <td className="px-6 py-3 pr-8 font-bold text-texto1 text-right">
                        ${prod.precio.toFixed(2)}
                      </td>
                      <td className="px-6 py-3 pr-8 font-bold text-texto1 text-sm text-right">
                        {prod.stock}
                      </td>

                      <td className="px-6 py-3 text-center">
                        <span className={`px-4 py-1 text-xs font-bold rounded-sm tracking-wide ${obtenerEstiloEstado(prod.estado)}`}>
                          {prod.estado}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-center space-x-2">
                        <button onClick={() => abrirModalEdicion(prod)}
                        className="bg-boton-editar text-texto-blanco px-4 py-1.5 rounded-sm text-xs font-semibold tracking-wider hover:opacity-90">
                          Editar
                        </button>
                        <button 
                          onClick={() => eliminarProducto(prod.id)}
                          className="bg-boton-eliminar text-texto-blanco px-4 py-1.5 rounded-sm text-xs font-semibold tracking-wider hover:opacity-90"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
      <ModalEditar
       isOpen={isEditModalOpen}
       onClose= {() => setIsEditModalOpen(false)}
       producto={productoSeleccionado}
       onSave={handleGuardarEdicion}
      />
      <ModalExito 
       isOpen={isModalExitoOpen} 
       mensaje="El producto ha sido guardado correctamente."
       onClose={() => {
         setIsModalExitoOpen(false); // Cerramos el modal
       }}
      />

      <Footer />
    </div>
  );
};

export default TablaProductos;