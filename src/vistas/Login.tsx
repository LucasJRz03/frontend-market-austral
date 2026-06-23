import React, { useState } from 'react';
import backgroundImage from '../assets/fondo-login.png';
import { Delete } from 'lucide-react';
import { USUARIO_ADMIN } from '../data/usuarioMock';
import { useNavigate } from 'react-router-dom';
import Header from '../componentes/header';
import Footer from '../componentes/footer'; 
import ModalRecuperar from '../componentes/ModalRecuperar'; 


const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errores, setErrores] = useState({ email: '', password: '', general: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrores({ ...errores, [e.target.name]: '', general: '' });
  };

  const handleClear = (campo: string) => {
   setFormData({ ...formData, [campo]: '' });
   setErrores({ ...errores, [campo]: '', general: '' });
  };

  const validarFormulario = () => {
    
    let valid = true;
    const nuevosErrores = { email: '', password: '', general: '' };

    if (!formData.email.trim()) {
      nuevosErrores.email = 'El correo electrónico es obligatorio.';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nuevosErrores.email = 'El formato del correo no es válido.';
      valid = false;
    }

    if (!formData.password.trim()) {
      nuevosErrores.password = 'La contraseña es obligatoria.';
      valid = false;
    }

    setErrores(nuevosErrores);
    return valid;
  };

 const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (validarFormulario()) {
      // Compara con los datos de usuariosMock
      if (
        formData.email !== USUARIO_ADMIN.email || 
        formData.password !== USUARIO_ADMIN.password
      ) {
        setErrores({
          ...errores,
          general: 'Correo electrónico o contraseña incorrectos.'
        });
        return; // Corta la ejecución si falló
      }

      console.log('¡Bienvenido!', USUARIO_ADMIN.nombre);
      navigate('/productos')
    }
  };

return (
    <div className="flex flex-col min-h-screen bg-fondo">
      
      {/* 1. Header */}
      <Header />

      {/* 2. Contenido Principal con el FONDO TRANSPARENTE */}
      <main className="flex-grow flex items-center justify-center p-6 bg-fondo relative">
        
        {/* --- CAPA DE FONDO TRANSPARENTE --- */}
        {/* Este div absoluto contiene la imagen con opacidad */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src={backgroundImage} 
            alt="Fondo de comercio electrónico" 
            className="w-full h-full object-cover opacity-25 grayscale" 
          />
        </div>
        {/* --- FIN CAPA DE FONDO --- */}

        {/* Card del Formulario - z-10 para que esté ARRIBA del fondo */}
        <div className="p-6 md:p-10 rounded-3xl shadow-xl w-full max-w-xl flex flex-col items-center z-10 relative bg-transparent">
          
          {/* Título Principal: Besley + espaciado (tracking) */}
          <h2 className="font-besley text-3xl font-bold text-center text-texto1 mb-10 tracking-[0.05em]">
            Sistema Administrativo
          </h2>
          {/* Mensaje de Error General (Datos incorrectos) */}
          <div className="min-h-[32px] flex items-center justify-center w-full mb-4">
            {errores.general && (
              <span className="text-error-input font-abeezee text-sm tracking-[0.05em]">{errores.general}</span>
            )}
          </div>
          <form onSubmit={handleSubmit} className="w-full space-y-7 max-w-md">
            
            {/* Input Correo */}
            <div className="flex flex-col">
              {/* Labels: Besley + espaciado */}
              <label className="font-besley text-texto1 font-semibold mb-2 tracking-[0.05em]" htmlFor="email">
                Correo electrónico:
              </label>
              <div className="relative w-full">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  // Input: ABeeZee + espaciado 
                  className="w-full p-4 pr-14 border border-texto2 rounded-xl bg-fondo-input-transparent font-abeezee text-texto1 tracking-[0.05em] focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario"
                  placeholder="escribir correo"
                />
                {/* Botón borrado con el icono posicionado a la derecha */}
                <button
                  type="button"
                  onClick={() => handleClear('email')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-texto1 hover:text-complementario transition-colors"
                >
                  <Delete size={24} strokeWidth={1.5} />
                </button>
              </div>
              {/* Mensaje de Error email (Datos incorrectos) */}
              <div className="min-h-[24px] mt-1">
                {errores.email && (
                  <span className="text-error-input font-abeezee text-sm tracking-[0.05em]">{errores.email}</span>
                )}
              </div>
            </div>

            {/* Input Contraseña */}
            <div className="flex flex-col">
              <label className="font-besley text-texto1 font-semibold mb-2 tracking-[0.05em]" htmlFor="password">
                Contraseña:
              </label>
              <div className="relative w-full">
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full p-4 pr-14 border border-texto2 rounded-xl bg-fondo-input-transparent font-abeezee text-texto1 tracking-[0.05em] focus:outline-none focus:border-primario focus:ring-1 focus:ring-primario"
                  placeholder="escribir contraseña"                
                />
                {/* Botón borrado con el icono posicionado a la derecha */}
                <button
                  type="button"
                  onClick={() => handleClear('password')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-texto1 hover:text-complementario transition-colors"
                >
                  <Delete size={24} strokeWidth={1.5} />
                </button>
              </div>
              
              <div className="min-h-[24px] mt-1">
                {errores.password && (
                  <span className="text-error-input font-abeezee text-sm tracking-[0.05em]">{errores.password}</span>
                )}
              </div>
            </div>

            <div className="text-left pb-2">
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault(); // Evita que la página recargue
                  setIsModalOpen(true); // Abre el modal
                }}
                className="font-besley text-texto1 text-sm tracking-[0.05em] underline hover:text-primario"
              >
                Olvido Su Contraseña?
              </a>
            </div>

            {/* Botón Ingresar*/}
            <div className="flex justify-center pt-3">
              <button 
                type="submit" 
                className="px-12 py-3 bg-primario text-texto2 font-besley font-bold tracking-[0.05em] hover:bg-secundario transition-colors rounded"
              >
                Ingresar
              </button>
            </div>

          </form>
        </div>

        <ModalRecuperar 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />

      </main>

      {/* 3. Footer */}
      <Footer />

    </div>
  );
};

export default Login;