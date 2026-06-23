import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Productos } from '../data/productosMock';

interface ModalEditarProps {
  isOpen: boolean;
  onClose: () => void;
  producto: Productos | null; 
  onSave: (productoEditado: Productos) => void; 
}

const ModalEditar: React.FC<ModalEditarProps> = ({ isOpen, onClose, producto, onSave }) => {
  const [formData, setFormData] = useState<Productos | null>(null);

  useEffect(() => {
    if (producto) {
      setFormData(producto);
    }
  }, [producto]);

  if (!isOpen || !formData) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'precio' || name === 'stock' ? Number(value) : value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      onSave(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 font-abeezee">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl relative overflow-hidden">
        
        {/* Encabezado del Modal */}
        <div className="bg-primario p-6 text-white flex justify-between items-center">
          <h2 className="font-besley text-xl font-bold tracking-[0.05em]">Editar Producto: {producto?.nombre}</h2>
          <button onClick={onClose} className="hover:text-complementario transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="grid grid-cols-2 gap-5">
            
            {/* Nombre */}
            <div className="flex flex-col col-span-2">
              <label className="font-besley text-texto1 font-semibold mb-1 text-sm">Nombre del Producto:</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="p-3 border border-texto2 rounded-xl bg-fondo-input text-sm focus:outline-none focus:border-primario"
              />
            </div>

            {/* Precio y Stock */}
            <div className="flex flex-col">
              <label className="font-besley text-texto1 font-semibold mb-1 text-sm">Precio ($):</label>
              <input
                type="number"
                name="precio"
                value={formData.precio}
                onChange={handleChange}
                className="p-3 border border-texto2 rounded-xl bg-fondo-input text-sm"
              />
            </div>
            <div className="flex flex-col">
              <label className="font-besley text-texto1 font-semibold mb-1 text-sm">Stock:</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="p-3 border border-texto2 rounded-xl bg-fondo-input text-sm"
              />
            </div>

            {/* Categoría y Miniatura */}
            <div className="flex flex-col">
              <label className="font-besley text-texto1 font-semibold mb-1 text-sm">Categoría:</label>
              <select
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                className="p-3 border border-texto2 rounded-xl bg-fondo-input text-sm"
              >
                <option value="Muebles">Muebles</option>
                <option value="Ropa">Ropa</option>
                <option value="Electrónica">Electrónica</option>
                <option value="Entretenimiento">Entretenimiento</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="font-besley text-texto1 font-semibold mb-1 text-sm">Ruta Miniatura:</label>
              <input
                type="text"
                name="miniatura"
                value={formData.miniatura}
                onChange={handleChange}
                className="p-3 border border-texto2 rounded-xl bg-fondo-input text-sm focus:outline-none focus:border-primario"
              />
            </div>

            {/* Estado (Actualizado a Radio Buttons) */}
            <div className="flex flex-col col-span-2 pt-2">
              <label className="font-besley text-texto1 font-semibold mb-2 text-sm">Estado:</label>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="estado"
                    value="Inactivo"
                    checked={formData.estado === 'Inactivo'}
                    onChange={handleChange}
                    className="w-4 h-4 accent-primario"
                  />
                  <span>Inactivo</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="estado"
                    value="Activo"
                    checked={formData.estado === 'Activo'}
                    onChange={handleChange}
                    className="w-4 h-4 accent-primario"
                  />
                  <span>Activo</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="estado"
                    value="Pendiente"
                    checked={formData.estado === 'Pendiente'}
                    onChange={handleChange}
                    className="w-4 h-4 accent-primario"
                  />
                  <span>Pendiente</span>
                </label>
              </div>
            </div>

          </div>

          {/* Botones */}
          <div className="flex justify-end gap-4 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border-2 border-primario text-primario font-bold rounded-full hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-primario text-white font-bold rounded-full hover:bg-secundario shadow-md"
            >
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalEditar;