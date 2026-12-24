export interface MiembroEquipo {
  id: string;
  nombre: string;
  cargo: string;
  formacion: string;
  experiencia: string;
  foto?: `/images/${string}`;
}

export interface CampoPendiente {
  label: string;
  value: string;
}

/** Perfiles oficiales confirmados por el club. Pendientes de publicación. */
export const equipo: readonly MiembroEquipo[] = [];

export const equipoPage = {
  kicker: "Equipo",
  title: "Los líderes del club",
  description:
    "Conoce al equipo humano que trabaja por la formación y el crecimiento deportivo.",
} as const;

export const equipoPendiente = {
  count: 3,
  photoLabel: "Fotografía pendiente",
  name: "Nombre por confirmar",
  role: "Cargo por confirmar",
  fields: [
    { label: "Formación", value: "Pendiente de publicación." },
    {
      label: "Experiencia deportiva o profesional",
      value: "Pendiente de publicación.",
    },
  ] as const satisfies readonly CampoPendiente[],
} as const;

export function getEquipoPage() {
  return {
    page: equipoPage,
    oficiales: equipo,
    pendiente: equipoPendiente,
  };
}
