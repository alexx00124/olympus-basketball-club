# Roadmap

Estados pendientes de la demo y evolución prevista. El detalle funcional está en [features.md](features.md) y las decisiones en [decisions.md](decisions.md).

## Estado actual de la demo

La demo conserva el diseño de referencia y deja visibles los estados pendientes donde aún no hay datos oficiales. La comparación visual completa con los marcos de Figma sigue pendiente; el archivo nativo no se incluyó en el ZIP (ver [decisión D-03](decisions.md)).

## Corto plazo (antes de dar la demo por cerrada)

1. Completar el contenido oficial de `src/content/` (nosotros, equipo, trayectoria) sin inventar datos.
2. Cotejar los marcos de Figma a 390 y 1440 px y revisar la adaptación a tableta.
3. Mantener las comprobaciones locales y de GitHub Pages descritas en [deployment.md](deployment.md) para cada publicación.

## Futuro — integración Supabase

Cuando el alcance avance más allá de la demo estática, se incorporará **Supabase** con:

- **PostgreSQL**: deportistas, categorías, equipos, temporadas y partidos relacionados; contenido editorial y configuración del club.
- **Auth y RLS**: cuenta para el líder y permisos por rol. El sitio público podrá leer únicamente los registros aprobados para publicación; las fichas privadas, especialmente las de menores, serán accesibles solo para los roles autorizados.
- **Storage**: fotografías y documentos con políticas de acceso; la galería podrá seguir enlazando videos públicos alojados en YouTube.
- **Panel administrativo**: publicación de noticias y experiencias, edición de categorías, planes y horarios, y gestión de deportistas, fotos, videos y documentos.
- **Estadísticas**: registros por deportista y partido, con totales y promedios derivados por temporada.

### Condición explícita

El **alojamiento con servidor** se evaluará si el panel necesita rutas protegidas en servidor, operaciones privilegiadas o renderizado dinámico. Supabase Auth y RLS son compatibles con un cliente estático cuando la autorización se aplica en la base de datos. Esta decisión no afecta la exportación de la demo actual.

### Impacto previsto en la arquitectura

- Las funciones de consulta locales tipadas ([architecture.md](architecture.md)) son el punto de sustitución: pasar de fuente local a cliente Supabase sin reescribir las vistas.
- La persistencia de futuras inscripciones se definirá con el club, según los datos y permisos necesarios.
