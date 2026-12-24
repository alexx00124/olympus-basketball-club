# Arquitectura

Descripción estructural del sitio demo. El flujo de datos y las funcionalidades por ruta están en [features.md](features.md); las restricciones de build y publicación, en [deployment.md](deployment.md).

## Principios

- **Exportación estática primero**: toda decisión de código debe poder compilar a HTML estático (`output: export`, `trailingSlash`, imágenes `unoptimized`). No hay servidor en runtime durante la demo.
- **Modular y local**: la UI se organiza por dominio; el contenido vive en módulos locales tipados, sin llamadas de red ni bases de datos.
- **Prefijo configurable**: `NEXT_PUBLIC_BASE_PATH` define la subruta bajo la que se sirve el sitio (GitHub Pages). Todos los enlaces y assets deben respetarlo.

## Estructura de carpetas

```
src/
  app/
    (public)/          # grupo de rutas públicas sin prefijo de URL
      layout.tsx       # layout compartido (cabecera con menú y CTA, pie)
      page.tsx         # inicio /
      ...              # nosotros, equipo, contacto, trayectoria/*
    layout.tsx         # raíz (fuentes, metadatos)
    fonts/             # fuentes locales embebidas (Inter, Barlow Condensed)
  features/            # bloques por dominio (contacto, noticias, galería…)
  components/
    layout/            # Header, Navbar, Footer, Brand
  content/             # datos oficiales tipados (navegacion, logros, equipo…)
  config/site.ts       # datos globales del sitio
  lib/                 # utilidades (p. ej. asset-path para NEXT_PUBLIC_BASE_PATH)
public/
  images/              # assets gráficos locales
  fonts/               # licencias OFL de las fuentes
scripts/check-export.mjs  # verificación de la exportación y la subruta
.github/workflows/deploy.yml  # CI y despliegue (ver deployment.md)
```

- **`src/app/(public)`**: define el layout compartido (cabecera con menú y CTA, pie). Las rutas se declaran dentro del grupo para que la URL final quede sin segmento extra.
- **`src/features/`**: lógica y composición de cada bloque (p. ej. canales de contacto, grid de noticias, galería con diálogo de foto/video).
- **`src/components/`**: piezas genéricas compartidas entre features (botones, tarjetas, contenedores, iconos de Lucide).
- **`src/content/`**: los datos oficiales y sus tipos. Las consultas son exportaciones locales tipadas (p. ej. `logros.ts`, `noticias.ts`, `navegacion.ts`), de modo que cambiar una fuente local por otra (Supabase, en el futuro) no obligue a reescribir las vistas. Ver [decisions.md](decisions.md).
- **`src/lib/asset-path.ts`**: helper central para resolver rutas y assets con `NEXT_PUBLIC_BASE_PATH`; usarlo en lugar de concatenar el prefijo a mano.

## Rutas

Nueve rutas públicas, todas con barra final gracias a `trailingSlash`:

| Ruta | Grupo |
| --- | --- |
| `/` | Inicio |
| `/nosotros/` | Nosotros |
| `/equipo/` | Equipo |
| `/contacto/#inscripcion` | Contacto e Inscripciones |
| `/trayectoria/logros-individuales/` | Trayectoria |
| `/trayectoria/logros-colectivos/` | Trayectoria |
| `/trayectoria/deportistas/` | Trayectoria |
| `/trayectoria/noticias/` | Trayectoria |
| `/trayectoria/galeria/` | Trayectoria |

## Flujo de datos

```
src/content/ (datos tipados)
   └─> exportaciones/consultas locales
          └─> src/features/ (bloques)
                 └─> src/components/ (UI)
                        └─> src/app/(public) (página)
                               └─> HTML estático exportado (out/)
```

En la demo el flujo termina en HTML estático: no hay backend, no hay almacenamiento y el formulario no envía datos a ningún servicio (ver [features.md](features.md)).

## Restricciones derivadas

- Componentes de cliente (`"use client"`) solo donde haya interacción real (menú móvil, diálogos de galería, formulario); el resto permanece en el servidor para un HTML mínimo.
- Nada de cookies, `headers()`, route handlers dinámicos ni imágenes optimizadas en servidor.
- Estados de carga/vacío obligatorios ante datos ausentes, sin inventar contenido.
