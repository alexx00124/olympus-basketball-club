# Decisiones registradas

Decisiones técnicas del alcance demo, con contexto y estado. No se repiten aquí convenciones generales (ver [AGENTS.md](../AGENTS.md)) ni pasos de publicación (ver [deployment.md](deployment.md)).

## D-01 — Exportación estática (GitHub Pages)

- **Decisión**: `output: export` con `trailingSlash` y `next/image` en `unoptimized`.
- **Contexto**: la demo no necesita servidor; GitHub Pages solo sirve archivos estáticos.
- **Consecuencias**: prohibidas las APIs de servidor en runtime; imágenes sin optimización en servidor; rutas con barra final.
- **Estado**: vigente.

## D-02 — Prefijo de subruta `NEXT_PUBLIC_BASE_PATH`

- **Decisión**: toda referencia a rutas, assets y fuentes se resuelve con el prefijo configurado por `NEXT_PUBLIC_BASE_PATH`.
- **Contexto**: GitHub Pages publica bajo una subruta del tipo `/<repo>/`, distinta del dominio raíz.
- **Consecuencias**: nada de enlaces absolutos a `/` sin considerar el prefijo; debe comprobarse en localhost **y** bajo la subruta.
- **Estado**: vigente.

## D-03 — Diseño desde Figma + ZIP HTML, sin `.fig`

- **Decisión**: la composición de referencia es Figma (390 / tableta / 1440) junto con una adaptación incluida en ZIP con HTML.
- **Contexto**: no se dispone del archivo `.fig`.
- **Consecuencias**: la **exactitud** del resultado frente al diseño **no está verificada de forma automática**; la validación visual final es manual, en navegador. No afirmar fidelidad sin revisión.
- **Estado**: vigente, verificación pendiente.

## D-04 — Fuentes OFL locales

- **Decisión**: Inter y Barlow Condensed Bold se sirven desde el propio proyecto (licencia OFL), sin CDNs externas.
- **Contexto**: exportación estática, control de dependencias externas y de funcionamiento offline.
- **Estado**: vigente.

## D-05 — Formulario sin almacenamiento

- **Decisión**: el formulario de inscripción solo prepara WhatsApp/correo o copia el mensaje; no guarda ni transmite datos por sí mismo.
- **Contexto**: sin backend en la demo y minimización de datos personales.
- **Consecuencias**: no hay persistencia ni analítica de envíos; cualquier persistencia real exige un backend (ver [roadmap.md](roadmap.md)).
- **Estado**: vigente para la demo.

## D-06 — Contenido local tipado, sin datos inventados

- **Decisión**: consultas de contenido locales y tipadas; ante la ausencia de información oficial, estados vacíos/pendientes.
- **Contexto**: evitar cifras, nombres o noticias fabricadas en un sitio institucional.
- **Estado**: vigente.

## D-07 — Supabase diferido

- **Decisión**: postergar DB/Auth/Storage/RLS, panel, estadísticas y CRUD hasta después de la demo; evaluar alojamiento con servidor en ese momento.
- **Contexto**: el alcance actual es estático y la demo no requiere persistencia.
- **Estado**: futuro; ver [roadmap.md](roadmap.md).
