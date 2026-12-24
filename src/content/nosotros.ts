export type NosotrosSectionId = "mision" | "vision" | "valores";

export interface NosotrosSection {
  id: NosotrosSectionId;
  heading: string;
  body: string;
  image: `/images/${string}`;
  imageAlt: string;
  reverse: boolean;
}

export const nosotrosPage = {
  kicker: "Nosotros",
  title: "Nuestra identidad",
} as const;

export const nosotrosIntro = {
  eyebrow: "Nosotros",
  headingLines: ["Más que", "baloncesto."] as const,
  paragraphs: [
    "OLYMPUS BASKETBALL CLUB nació en 2026 con el propósito de formar deportistas y personas íntegras a través del baloncesto, promoviendo la disciplina, el respeto y el trabajo en equipo.",
    "Buscamos construir una comunidad deportiva que impulse el talento de niños, niñas y jóvenes, brindándoles oportunidades para crecer, competir y superar sus propios límites, dentro y fuera de la cancha.",
  ] as const,
  image: "/images/mision.webp" as const,
  imageAlt: "Sesión de baloncesto de la comunidad",
} as const;

export const nosotrosSecciones: readonly NosotrosSection[] = [
  {
    id: "mision",
    heading: "Misión",
    body: "En OLYMPUS BASKETBALL CLUB tenemos como misión formar deportistas y personas integrales a través del baloncesto, promoviendo el desarrollo de habilidades deportivas, físicas, sociales y humanas. Buscamos brindar espacios de aprendizaje, inclusión y crecimiento, fundamentados en el respeto, la disciplina, el compromiso y el trabajo en equipo, contribuyendo a la formación de niños, niñas y jóvenes capaces de superar sus propios límites y aportar positivamente a la sociedad.",
    image: "/images/mision-original.webp",
    imageAlt: "Personas practicando baloncesto",
    reverse: false,
  },
  {
    id: "vision",
    heading: "Visión",
    body: "Para el año 2030, OLYMPUS BASKETBALL CLUB será reconocido como un club de baloncesto referente en Bogotá por su calidad formativa, su compromiso con el desarrollo integral de niños, niñas y jóvenes y sus logros deportivos. Aspiramos a consolidar una institución sólida, con identidad propia, sentido de pertenencia y oportunidades de crecimiento, que impulse deportistas hacia nuevos escenarios competitivos y forme personas que trasciendan dentro y fuera de la cancha.",
    image: "/images/entrenamiento.webp",
    imageAlt: "Entrenamiento en la cancha",
    reverse: true,
  },
  {
    id: "valores",
    heading: "Valores",
    body: "Respeto, compromiso y trabajo en equipo, dentro y fuera de la cancha.",
    image: "/images/equipo.webp",
    imageAlt: "Manos unidas de un equipo",
    reverse: false,
  },
];
