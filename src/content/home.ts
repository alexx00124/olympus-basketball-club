import { borradorExperiencia } from "./experiencias";
import { fotosGaleria, type FotoGaleria } from "./galeria";
import {
  contactLink,
  navigation,
  signupLink,
  trayectoria,
} from "./navegacion";
import { borradoresNoticias } from "./noticias";

export interface HomeLink {
  label: string;
  href: `/${string}`;
}

export interface HomeNewsItem {
  id: string;
  titulo: string;
  resumen: string;
  fecha: string | null;
  imagen: string;
  estado: "borrador" | "publicada";
}

export const homeHero = {
  eyebrow: "Club de baloncesto · Desde 2026",
  tagline: "Ser, crecer, trascender.",
  description:
    "Formamos jugadores y competimos con carácter. Dentro y fuera de la cancha, el equipo va primero.",
  primaryCta: { label: "Únete al equipo", href: signupLink.href } as HomeLink,
  secondaryCta: {
    label: "Conoce el club",
    href: navigation[1].href,
  } as HomeLink,
  explore: { label: "Explora el club", href: "#nosotros" } as const,
  note: "Más que un deporte. Una forma de vida.",
} as const;

export const homeClubLinks = [navigation[2], ...trayectoria] as const;

export const homeNewsLinks = {
  all: trayectoria[3].href,
  gallery: trayectoria[4].href,
} as const;

export const homeGalleryPending = {
  title: "Videos del club",
  detail: "Pendientes de publicación",
} as const;

export const homeCta = {
  title: "El próximo paso empieza aquí.",
  description:
    "¿Quieres jugar con nosotros o apoyar al club? Buscamos jugadores y patrocinadores que compartan nuestra manera de entender el deporte.",
  primary: { label: "Únete al equipo", href: signupLink.href } as HomeLink,
  secondary: {
    label: "Patrocina al club",
    href: contactLink.href,
  } as HomeLink,
} as const;

/**
 * Espacios editoriales del diseño de referencia (borradores), en el orden de la portada.
 * No son publicaciones oficiales ni fechas confirmadas.
 */
export function getHomeNews(): readonly HomeNewsItem[] {
  const [pruebas, experiencias] = borradoresNoticias;
  const items: HomeNewsItem[] = [];

  if (pruebas) {
    items.push({
      id: pruebas.id,
      titulo: pruebas.titulo,
      resumen: pruebas.resumen,
      fecha: pruebas.fecha,
      imagen: pruebas.imagen,
      estado: pruebas.estado,
    });
  }

  items.push({
    id: borradorExperiencia.id,
    titulo: borradorExperiencia.titulo,
    resumen: borradorExperiencia.resumen,
    fecha: borradorExperiencia.fecha,
    imagen: borradorExperiencia.imagen,
    estado: borradorExperiencia.estado,
  });

  if (experiencias) {
    items.push({
      id: experiencias.id,
      titulo: experiencias.titulo,
      resumen: experiencias.resumen,
      fecha: experiencias.fecha,
      imagen: experiencias.imagen,
      estado: experiencias.estado,
    });
  }

  return items;
}

/** Fotografías de referencia del proyecto con la composición asimétrica de Inicio. */
export function getHomeGallery(): readonly FotoGaleria[] {
  return fotosGaleria;
}
