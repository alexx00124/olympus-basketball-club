import { assetPath } from '@/lib/asset-path';

export interface Noticia {
  id: string;
  titulo: string;
  resumen: string;
  fecha: string | null;
  imagen: string;
  /** 'publicada' reservado a contenidos aprobados por el club. */
  estado: 'borrador' | 'publicada';
}

/** Noticias oficiales aprobadas. No se publica ninguna hasta su confirmación. */
export const noticias: Noticia[] = [];

/**
 * Espacios editoriales del diseño de referencia (ZIP), rotulados como borradores.
 * No constituyen publicaciones oficiales ni fechas confirmadas.
 */
export const borradoresNoticias: readonly Noticia[] = [
  {
    id: 'pruebas-y-formacion',
    titulo: 'Pruebas y formación',
    resumen: 'Información de próximas convocatorias pendiente de confirmación.',
    fecha: null,
    imagen: assetPath('/images/mision.webp'),
    estado: 'borrador',
  },
  {
    id: 'experiencias-deportivas',
    titulo: 'Experiencias deportivas',
    resumen: 'Espacio reservado para noticias verificadas del club.',
    fecha: null,
    imagen: assetPath('/images/entrenamiento.webp'),
    estado: 'borrador',
  },
];
