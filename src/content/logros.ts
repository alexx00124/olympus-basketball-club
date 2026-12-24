export type LogroTipo = "individuales" | "colectivos";

export interface Logro {
  id: string;
  titulo: string;
  sujeto: string;
  evento: string;
  fecha: string;
  imagen?: `/images/${string}`;
}

export interface CampoLogro {
  label: string;
  value: string;
}

/** Reconocimientos individuales verificados. Pendientes de publicación. */
export const logrosIndividuales: readonly Logro[] = [];

/** Reconocimientos colectivos verificados. Pendientes de publicación. */
export const logrosColectivos: readonly Logro[] = [];

export const logrosPage = {
  kicker: "Trayectoria",
  description: "Reconocimientos y resultados deportivos del club.",
  emptyNotice: "Aún no se han publicado logros verificados.",
  pendingTitle: "Reconocimiento pendiente",
  photoLabel: "Fotografía del reconocimiento pendiente",
  pendingCount: 2,
  pendingValue: "Por confirmar",
} as const;

export function getLogrosPage(tipo: LogroTipo) {
  const esIndividual = tipo === "individuales";
  const subjectLabel = esIndividual ? "Deportista" : "Equipo";

  return {
    ...logrosPage,
    tipo,
    title: esIndividual ? "Logros individuales" : "Logros colectivos",
    subjectLabel,
    items: esIndividual ? logrosIndividuales : logrosColectivos,
    pendingFields: [
      { label: subjectLabel, value: logrosPage.pendingValue },
      { label: "Campeonato o reconocimiento", value: logrosPage.pendingValue },
      { label: "Fecha", value: logrosPage.pendingValue },
    ] as const satisfies readonly CampoLogro[],
  };
}
