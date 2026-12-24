type NavLink = { label: string; href: `/${string}` };

export const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros/" },
  { label: "Equipo", href: "/equipo/" },
] as const satisfies readonly NavLink[];

export const trayectoria = [
  { label: "Logros individuales", href: "/trayectoria/logros-individuales/" },
  { label: "Logros colectivos", href: "/trayectoria/logros-colectivos/" },
  { label: "Deportistas", href: "/trayectoria/deportistas/" },
  { label: "Noticias y experiencias", href: "/trayectoria/noticias/" },
  { label: "Galería", href: "/trayectoria/galeria/" },
] as const satisfies readonly NavLink[];

export const contactLink = { label: "Contacto", href: "/contacto/" } as const satisfies NavLink;
export const signupLink = { label: "Inscripciones", href: "/contacto/#inscripcion" } as const satisfies NavLink;
