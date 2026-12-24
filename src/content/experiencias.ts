import { assetPath } from '@/lib/asset-path';

export interface Experiencia {
  id: string;
  titulo: string;
  resumen: string;
  fecha: string | null;
  imagen: string;
  /** 'publicada' reservado a contenidos aprobados por el club. */
  estado: 'borrador' | 'publicada';
}

/** Experiencias verificadas y aprobadas por el club. Aún no hay ninguna. */
export const experiencias: Experiencia[] = [];

/**
 * Espacio reservado en el diseño de referencia (ZIP) para actividades de la comunidad.
 * Es un borrador editorial, no una actividad confirmada.
 */
export const borradorExperiencia: Experiencia = {
  id: 'una-cancha-para-todo-el-barrio',
  titulo: 'Una cancha para todo el barrio',
  resumen: 'Espacio reservado para experiencias y actividades de la comunidad.',
  fecha: null,
  imagen: assetPath('/images/equipo.webp'),
  estado: 'borrador',
};
