import React, { useState } from 'react';
import { X, CheckCircle, Delete } from 'lucide-react';

interface ModalRecuperarProps {
  isOpen: boolean;
  onClose: () => void;
}

const ModalRecuperar: React.FC<ModalRecuperarProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [paso, setPaso] = useState<1 | 2>(1); // 1: Pedir correo, 2: Notificación de envío

  // Si el modal está cerrado, no renderiza nada
  if (!isOpen) return null;

  const handleClear = () => {
  setEmail('');
  setError(''); 
}

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!email.trim()) {
      setError('Por favor, ingresá tu correo electrónico.');
      return;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('El formato del correo no es válido.');
      return;
    }

    setError('');
    setPaso(2);
  };

  const handleCerrarCompleto = () => {
    setEmail('');
    setError('');
    setPaso(1);
    onClose();
  };

  return (
    // Fondo oscuro semi-transparente que cubre toda la pantalla
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 font-abeezee">
      
      {/* Contenedor de la ventana modal */}
      <div className="bg-fondo rounded-3xl shadow-2xl w-full max-w-md relative p-8">
        
        {/* Botón para cerrar (Cruz en la esquina) */}
        <button 
          onClick={handleCerrarCompleto}
          className="absolute top-6 right-6 text-texto1 hover:text-complementario transition-colors"
        >
          <X size={24} strokeWidth={2} />
        </button>

        {paso === 1 ? (
          /* 1: FORMULARIO DE CORREO */
          <div className="flex flex-col items-center">
            <h2 className="font-besley text-2xl font-bold text-texto1 mb-2 tracking-[0.05em] text-center">
              Recuperar Contraseña
            </h2>
            <p className="text-texto1 text-center mb-6 text-sm">
              Ingresá tu correo electrónico y te enviaremos un código para restablecer tu acceso.
            </p>

            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div className="flex flex-col">
                <div className="relative w-full">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    className={`w-full p-4 border rounded-xl bg-fondo-input-transparent font-abeezee text-texto1 tracking-[0.05em] focus:outline-none focus:ring-1 ${error ? 'border-complementario focus:border-complementario focus:ring-complementario' : 'border-texto2 focus:border-primario focus:ring-primario'}`}
                    placeholder="escribir correo"
                  />
                  <button
                   type="button"
                   onClick={handleClear}
                   className="absolute right-4 top-1/2 -translate-y-1/2 text-texto1 hover:text-complementario transition-colors"
                   >
                  <Delete size={24} strokeWidth={1.5} />
                  </button>
                </div>
                <div className="min-h-[24px] mt-1">
                  {error && (
                    <span className="text-error-input font-abeezee text-sm tracking-[0.05em]">{error}</span>
                  )}
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full p-4 bg-primario text-white font-besley font-bold text-lg rounded tracking-[0.05em] hover:bg-secundario transition-colors shadow-md mt-2 shadow-complementario"
              >
                Enviar Código
              </button>
            </form>
          </div>
        ) : (
          /* 2: MENSAJE DE ÉXITO */
          <div className="flex flex-col items-center text-center py-4">
            <CheckCircle className="text-green-500 mb-4" size={64} strokeWidth={1.5} />
            <h2 className="font-besley text-2xl font-bold text-texto1 mb-2 tracking-[0.05em]">
              ¡Código Enviado!
            </h2>
            <p className="text-texto1 mb-8">
              Revisá la bandeja de entrada de <strong>{email}</strong>. Te enviamos las instrucciones para continuar.
            </p>
            <button 
              onClick={handleCerrarCompleto}
              className="w-2/3 p-3 bg-primario text-white font-besley font-bold rounded-full tracking-[0.05em] hover:bg-secundario transition-colors shadow-md"
            >
              Entendido
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default ModalRecuperar;