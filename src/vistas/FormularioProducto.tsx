import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../componentes/header';
import Footer from '../componentes/footer';
import { USUARIO_ADMIN } from '../data/usuarioMock';
import backgroundImage from '../assets/fondo-form.png';
import ModalExito from '../componentes/ModalExito';
import type { Productos } from '../data/productosMock';

import { LogOut } from 'lucide-react'; 

const FormularioProducto: React.FC = () => {
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '', 
    categoria: '',
    precio: '',
    stock: '',
    estado: 'Pendiente', 
    miniatura: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    //Actualiza el estado con lo que el usuario está escribiendo
    setFormData({ ...formData, [name]: value });

    // números negativos
    if ((name === 'precio' || name === 'stock') && Number(value) < 0) {
      setError(`El ${name} no puede ser un número negativo.`);
      return; // Corta la ejecución acá para que el error se mantenga visible
    }

    // borrado de campos obligatorios
    if ((name === 'nombre' || name === 'categoria' || name === 'precio' || name === 'stock') && value.trim() === '') {
      setError(`El campo ${name} no puede quedar vacío.`);
      return;
    }
    //limpia cualquier error
    setError('');
  };

  const handleLimpiarCampos = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      categoria: '',
      precio: '',
      stock: '',
      estado: 'Pendiente', //por defecto
      miniatura: ''
    });
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // validar campos vacios
    if (!formData.nombre || !formData.categoria || !formData.precio || !formData.stock) {
      setError('Por favor, completá todos los campos obligatorios (*).');
      return;
    }

    // validar números negativos
    if (Number(formData.precio) < 0 || Number(formData.stock) < 0) {
      setError('El precio y el stock no pueden ser números negativos.'); 
      return 
    }

    // Trae la lista actual de la memoria (o un array vacío si falla)
    const productosGuardados = localStorage.getItem('market_productos');
    const listaActual = productosGuardados ? JSON.parse(productosGuardados) : [];

    // Arma el nuevo producto calculando el ID nuevo
    const nuevoProducto = {
      ...formData,
      id: listaActual.length > 0 ? Math.max(...listaActual.map((p: Productos) => p.id)) + 1 : 1,
      precio: Number(formData.precio),
      stock: Number(formData.stock),
      miniatura: formData.miniatura || './fotos-productos/aurora-audio.png' 
    };

    // Guarda la lista vieja + el producto nuevo
    const nuevaLista = [...listaActual, nuevoProducto];
    localStorage.setItem('market_productos', JSON.stringify(nuevaLista));

    // modal de éxito
    setIsModalOpen(true);
  };

 return (
    <div className="flex flex-col min-h-screen bg-fondo font-abeezee">
      <Header usuario={USUARIO_ADMIN} />

      {/* MAIN: padding en móvil (p-4) y en PC (md:p-8) */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-8 relative">
         <div className="absolute inset-0 z-0 overflow-hidden">
            <img 
              src={backgroundImage} 
              alt="Fondo de formulario" 
              className="w-full h-full object-cover opacity-25 grayscale" 
            />
          </div>
          
        {/* CONTENEDOR: padding interno en móvil (p-6) y PC (md:p-10) */}
        <div className="bg-transparent p-6 md:p-10 rounded-3xl shadow-xl w-full max-w-2xl z-10 relative">
          
          <div className="relative mb-8 flex flex-col md:flex-row justify-center items-center">
            {/* BOTÓN VOLVER: En móvil se posiciona relativo arriba del título, en PC vuelve a la esquina (md:absolute) */}
            <button 
              type="button"
              onClick={() => navigate('/productos')}
              className="static md:absolute md:left-0 md:top-0 mb-4 md:mb-0 flex flex-col items-center text-texto1 hover:text-complementario transition-colors self-start md:self-auto"
            >
              <LogOut size={28} strokeWidth={1.5} className="scale-x-[-1]" />
              <span className="font-besley text-xs font-bold tracking-[0.05em] mt-1">Volver</span>
            </button>
            
            <h2 className="font-besley text-2xl md:text-3xl font-bold text-texto1 tracking-[0.05em] text-center">
              Alta de Producto
            </h2>
          </div>
          
          {/* min-h-[...] reserva los px para el contenido*/}
          <div className="min-h-[36px] mb-4">
            {error && (
              <span className="text-error font-abeezee text-sm p-2 block text-center">
                {error}
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-5" noValidate>
            
            <div className="flex flex-col">
              <label className="font-besley text-texto1 font-semibold mb-2 tracking-[0.05em] text-sm md:text-base">
                <span className="text-complementario mr-1">*</span>Nombre del Producto:
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="w-full p-3 border border-texto2 rounded-xl bg-fondo-input text-texto1 focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario"
                placeholder="Añadir nombre del producto"
              />
            </div>

            <div className="flex flex-col">
              <label className="font-besley text-texto1 font-semibold mb-2 tracking-[0.05em] text-sm md:text-base">
                Descripción:
              </label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-texto2 rounded-xl bg-fondo-input text-texto1 focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario resize-none"
                placeholder="Ingrese una descripción (opcional)"
              />
            </div>

            {/* FILAS: Una sola columna en móvil (grid-cols-1), dos en tablet/PC (md:grid-cols-2) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label className="font-besley text-texto1 font-semibold mb-2 tracking-[0.05em] text-sm md:text-base">
                  <span className="text-complementario mr-1">*</span>Precio ($):
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  name="precio"
                  value={formData.precio}
                  onChange={handleChange}
                  className="w-full p-3 border border-texto2 rounded-xl bg-fondo-input text-texto1 focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario"
                  placeholder="0.00"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-besley text-texto1 font-semibold mb-2 tracking-[0.05em] text-sm md:text-base">
                  <span className="text-complementario mr-1">*</span>Stock:
                </label>
                <input
                  type="number"
                  name="stock"
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full p-3 border border-texto2 rounded-xl bg-fondo-input text-texto1 focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario"
                  placeholder="0"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label className="font-besley text-texto1 font-semibold mb-2 tracking-[0.05em] text-sm md:text-base">
                  <span className="text-complementario mr-1">*</span>Categoría:
                </label>
                <select
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                  className="w-full p-3 border border-texto2 rounded-xl bg-fondo-input text-texto1 focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="Muebles">Muebles</option>
                  <option value="Ropa">Ropa</option>
                  <option value="Electrónica">Electrónica</option>
                  <option value="Entretenimiento">Entretenimiento</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="font-besley text-texto1 font-semibold mb-2 tracking-[0.05em] text-sm md:text-base">
                  Ruta de la Miniatura:
                </label>
                <input
                  type="text"
                  name="miniatura"
                  value={formData.miniatura}
                  onChange={handleChange}
                  className="w-full p-3 border border-texto2 rounded-xl bg-fondo-input text-texto1 focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario"
                  placeholder="Ruta de la imagen"
                />
              </div>
            </div>

            <div className="flex flex-col pt-2">
              <label className="font-besley text-texto1 font-semibold mb-3 tracking-[0.05em] text-sm md:text-base">
                <span className="text-complementario mr-1">*</span>Estado Del Producto:
              </label>
              {/* RADIO BUTTONS: En móvil se ponen en columna (flex-col), en PC en fila (md:flex-row) */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="estado"
                    value="Inactivo"
                    checked={formData.estado === 'Inactivo'}
                    onChange={handleChange}
                    className="w-4 h-4 accent-primario"
                  />
                  <span className="text-texto1 tracking-[0.05em]">Inactivo</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="estado"
                    value="Activo"
                    checked={formData.estado === 'Activo'}
                    onChange={handleChange}
                    className="w-4 h-4 accent-primario"
                  />
                  <span className="text-texto1 tracking-[0.05em]">Activo</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="estado"
                    value="Pendiente"
                    checked={formData.estado === 'Pendiente'}
                    onChange={handleChange}
                    className="w-4 h-4 accent-primario"
                  />
                  <span className="text-texto1 tracking-[0.05em]">Pendiente</span>
                </label>

              </div>
            </div>

            {/* BOTONES: En móvil son 100% de ancho y apilados (flex-col), en PC vuelven a estar uno al lado del otro */}
            <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-8 pt-6">
              <button
                type="submit"
                className="w-full md:w-auto px-6 py-3 bg-primario text-white font-besley font-bold tracking-[0.05em] hover:bg-secundario transition-colors rounded shadow-md text-sm md:text-base">
                Guardar Producto
              </button>
              <button
                type="button"
                onClick={handleLimpiarCampos}
                className="w-full md:w-auto px-6 py-3 bg-primario text-white font-besley font-bold tracking-[0.05em] hover:bg-secundario transition-colors rounded shadow-md text-sm md:text-base">
                Limpiar Campos
              </button>
            </div>

          </form>
        </div>
        <ModalExito 
          isOpen={isModalOpen} 
          mensaje="El producto ha sido guardado correctamente."
          onClose={() => {
            setIsModalOpen(false); 
            navigate('/productos'); 
          }}
        />
      </main>

      <Footer />
    </div>
  );
};

export default FormularioProducto;