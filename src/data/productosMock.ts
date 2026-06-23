import fotoSillon from "./fotos-productos/sillon-de-acento.png";
import fotoSueterAzul from "./fotos-productos/sueter-azul.png";
import fotoAurora from './fotos-productos/aurora-r-1-mirrorless.png';
import fotoAuroraAudio from './fotos-productos/aurora-audio.png';
import fotoMesaCentro from './fotos-productos/mesa-de-centro.png';
import fotoCardigan from './fotos-productos/cardigan-con-cuello-esmoquin.png';
import fotoCamaRoble from './fotos-productos/cama-en-roble-claro.png';
import fotoConsola from './fotos-productos/consola-de-juegos.png'; 

export interface Productos {
  id: number;
  miniatura: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  estado: 'Activo' | 'Inactivo' | 'Pendiente';
}


export const PRODUCTOS_INICIALES: Productos[] = [
  {
    id: 1,
    miniatura: fotoSillon, 
    nombre: 'Sillón De Acento',
    categoria: 'Muebles',
    precio: 549.00,
    stock: 130,
    estado: 'Activo'
  },
  {
    id: 2,
    miniatura: fotoSueterAzul,
    nombre: 'Suéter Azul',
    categoria: 'Ropa',
    precio: 59.99,
    stock: 100,
    estado: 'Activo'
  },
  {
    id: 3,
    miniatura: fotoAurora,
    nombre: 'Aurora R-1 Mirrorless',
    categoria: 'Electrónica',
    precio: 1150.99,
    stock: 35,
    estado: 'Activo'
  },
  {
    id: 4,
    miniatura: fotoAuroraAudio,
    nombre: 'Aurora Audio',
    categoria: 'Electrónica',
    precio: 385.000,
    stock: 150,
    estado: 'Activo'
  },
  {
    id: 5,
    miniatura: fotoMesaCentro,
    nombre: 'Mesa De Centro',
    categoria: 'Muebles',
    precio: 124.00,
    stock: 103,
    estado: 'Inactivo'
  },
  {
    id: 6,
    miniatura: fotoCardigan,
    nombre: 'Cárdigan Con Cuello Esmoquin',
    categoria: 'Ropa',
    precio: 92.500,
    stock: 10,
    estado: 'Pendiente'
  },
  {
    id: 7,
    miniatura: fotoCamaRoble,
    nombre: 'Cama En Roble Claro',
    categoria: 'Muebles',
    precio: 845.000,
    stock: 0,
    estado: 'Inactivo'
  },
  {
    id: 8,
    miniatura: fotoConsola,
    nombre: 'Consola De Juegos Aurora',
    categoria: 'Entretenimiento',
    precio: 549.99,
    stock: 223,
    estado: 'Pendiente'
  },

];