import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react'; 

import logoMarket from '../assets/logo-main.png'; 
import logoUserDefault from '../assets/icono-login.png'; 

interface HeaderProps {
  usuario?: {
    nombre: string;
    fotoPerfil: string;
  };
}

const Header: React.FC<HeaderProps> = ({ usuario }) => {
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    navigate('/');
  };

  return (
    <header className="bg-primario text-texto2 px-6 py-0 flex justify-between items-center shadow-md z-20 relative">
      <div className="flex items-center gap-3">
        <img 
          src={logoMarket} 
          alt="Logo Market Austral" 
          className="w-28 h-28 object-contain" 
        />
        <h1 className="font-besley text-xl tracking-[0.05em] hidden md:block">MARKET AUSTRAL</h1>
      </div>
      
      <div className="flex items-center gap-4 text-texto2">
        {usuario ? (
          // VISTA SI HAY USUARIO (Tabla de Productos)
          <>
            <div className="flex items-center gap-3 border-r border-texto2/30 pr-4">
              <div className="w-10 h-10 rounded-full border-2 border-texto2 overflow-hidden flex items-center justify-center">
                <img
                  src={usuario.fotoPerfil}
                  alt={`Perfil de ${usuario.nombre}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-besley text-lg tracking-[0.05em] underline cursor-pointer hidden md:block">
                {usuario.nombre}
              </span>
            </div>

            {/* BOTÓN CERRAR SESIÓN */}
            <button 
              onClick={handleCerrarSesion}
              title="Cerrar sesión"
              className="flex items-center gap-2 text-texto2 hover:text-complementario transition-colors p-2 rounded-full"
            >
              <LogOut size={24} strokeWidth={2} />
              <span className="hidden md:block font-besley text-sm font-bold tracking-[0.05em]">Salir</span>
            </button>
          </>
        ) : (
          // VISTA POR DEFECTO (Login)
          <>
            <div className="w-9 h-9 bg-texto2 rounded-full flex items-center justify-center text-primario text-xl font-bold">
              <img
                src={logoUserDefault}
                alt="logo de usuario"
                className="w-10 h-10 rounded-full"
              />
            </div>
            <span className="font-besley text-lg tracking-[0.05em] underline cursor-pointer">
              Usuario
            </span>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;