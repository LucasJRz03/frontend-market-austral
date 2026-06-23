import React from 'react';
import { CheckCircle } from 'lucide-react';

interface ModalExitoProps {
    isOpen: boolean;
    onClose: () => void;
    mensaje: string; 
}

const ModalExito: React.FC<ModalExitoProps> = ({ isOpen, onClose, mensaje }) => {
    if (!isOpen) return null; 

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 font-abeezee">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm flex flex-col items-center text-center p-8">
                <CheckCircle className="text-green-500 mb-4" size={64} strokeWidth={1.5} />
                <h2 className="font-besley text-2xl font-bold text-texto1 mb-2 tracking-[0.05rem]">¡Éxito!</h2>

                <p className="text-texto1 mb-8">
                    {mensaje}
                </p>

                <button 
                onClick={onClose}
                className="w-full p-3 bg-primario text-white font-besley font-bold rounded-full tracking-[0.05rem] hover:bg-secundario transition-colors shadow-md">
                    Continuar
                </button>

            </div>
        </div>
    );
};

export default ModalExito;