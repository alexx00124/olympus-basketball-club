# Olympus Basketball Club — sitio demo

Sitio institucional de demostración para Olympus Basketball Club, construido con **Next.js 16 (App Router)**, **React 19**, **TypeScript en modo estricto**, **Tailwind CSS 4** y **Lucide React**. Se publica como exportación estática en GitHub Pages.

**Demo:** [alexx00124.github.io/olympus-basketball-club](https://alexx00124.github.io/olympus-basketball-club/).

## Requisitos

- Node.js 24
- npm, incluido con Node.js

## Instalación

```bash
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Ejecución

| Comando | Propósito |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | Análisis estático |
| `npm run typecheck` | Comprobación de tipos (TypeScript estricto) |
| `npm run build` | Build y exportación estática |
| `npm run check:export` | Verifica la salida exportada y la subruta (`scripts/check-export.mjs`) |

## Estructura y contenido

- Arquitectura, rutas y flujo de datos: [docs/architecture.md](docs/architecture.md)
- Rutas, menú, formulario y manejo de contenido: [docs/features.md](docs/features.md)
- Figma, paleta, tipografía y tokens: [docs/design-system.md](docs/design-system.md)

El contenido se edita en módulos locales tipados (`src/content/`), sin inventar datos: cuando falta información oficial se muestra un estado pendiente o vacío. Los recursos gráficos viven en `public/images` y las fuentes son de licencia **OFL** servidas localmente (licencias en `public/fonts/`).

- **Redes e inscripciones:** añade los enlaces y destinos oficiales en `src/content/contacto.ts`; las opciones del formulario se editan en `categorias.ts` y `planes.ts`.
- **Fotos y videos:** coloca las imágenes en `public/images/` y actualiza `src/content/galeria.ts` con sus textos alternativos y los videos públicos autorizados.
- **Documentos institucionales:** coloca los archivos aprobados en `public/documents/` y enlázalos desde `src/content/documentos.ts`.

## Publicación

El build exporta HTML estático compatible con GitHub Pages, con `trailingSlash`, imágenes sin optimización en servidor y prefijo de subruta configurable mediante `NEXT_PUBLIC_BASE_PATH`. El flujo automatizado y los pasos manuales están en [docs/deployment.md](docs/deployment.md).

## Documentación del proyecto

| Documento | Contenido |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Convenciones, comandos y criterios de aceptación |
| [docs/architecture.md](docs/architecture.md) | Estructura modular, rutas y datos |
| [docs/design-system.md](docs/design-system.md) | Diseño Figma, color, tipografía, responsive |
| [docs/features.md](docs/features.md) | Funcionalidades por ruta y formulario |
| [docs/decisions.md](docs/decisions.md) | Decisiones técnicas registradas |
| [docs/deployment.md](docs/deployment.md) | CI/CD y GitHub Pages |
| [docs/roadmap.md](docs/roadmap.md) | Pendientes y evolución prevista (Supabase) |
