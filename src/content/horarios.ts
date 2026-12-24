export interface Horario {
  dia: string;
  inicio: string;
  fin: string;
  categoria?: string;
}

/** Horarios de entrenamiento confirmados por el club. Pendientes de publicación. */
export const horarios: Horario[] = [];
