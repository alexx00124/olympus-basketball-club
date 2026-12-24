export interface Deportista {
  id: string;
  nombre: string;
  altura: string | null;
  foto?: `/images/${string}`;
}

/** Deportistas oficiales confirmados por el club. Pendientes de publicación. */
export const deportistas: readonly Deportista[] = [];

export const deportistasPage = {
  kicker: "Trayectoria",
  title: "Nuestros deportistas",
} as const;

export const deportistasPendiente = {
  count: 4,
  photoLabel: "Fotografía pendiente",
  name: "Nombre completo",
  heightLabel: "Altura: por confirmar",
} as const;

export function getDeportistasPage() {
  return {
    page: deportistasPage,
    oficiales: deportistas,
    pendiente: deportistasPendiente,
  };
}
