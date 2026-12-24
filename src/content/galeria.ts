import { assetPath } from '@/lib/asset-path';

export interface FotoGaleria {
  id: string;
  src: string;
  titulo: string;
  /** Define la composición asimétrica de la cuadrícula. */
  destacada?: boolean;
}

export interface VideoGaleria {
  id: string;
  /** Identificador público de un video de YouTube aprobado por el club (11 caracteres). */
  youtubeId: string;
  titulo: string;
}

/** Fotografías de referencia del proyecto, ordenadas según la composición del diseño. */
export const fotosGaleria: readonly FotoGaleria[] = [
  {
    id: 'trabajo-en-equipo',
    src: assetPath('/images/equipo-original.webp'),
    titulo: 'Trabajo en equipo',
    destacada: true,
  },
  {
    id: 'practica-de-baloncesto',
    src: assetPath('/images/mision-original.webp'),
    titulo: 'Práctica de baloncesto',
  },
  {
    id: 'entrenamientos',
    src: assetPath('/images/entrenamiento-4x3.webp'),
    titulo: 'Entrenamientos',
  },
  {
    id: 'en-la-cancha',
    src: assetPath('/images/mision.webp'),
    titulo: 'En la cancha',
  },
];

/** Videos públicos de YouTube aprobados. Ninguno configurado aún. */
export const videosGaleria: readonly VideoGaleria[] = [];
