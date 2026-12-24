# Despliegue

Publicación del sitio demo en GitHub Pages. Decisiones de fondo en [decisions.md](decisions.md); comandos locales en [README.md](../README.md).

## Modelo de publicación

- El build genera **HTML estático** (exportación de Next.js) que GitHub Pages sirve directamente.
- `trailingSlash` garantiza URLs con barra final compatibles con Pages.
- Las imágenes se exportan sin optimización (`unoptimized`) y viven en `public/images`.
- El prefijo de subruta se define con **`NEXT_PUBLIC_BASE_PATH`**; en CI lo aporta `actions/configure-pages` y en local puede quedar vacío. Bajo esa subruta deben resolver: HTML, JS/CSS, imágenes y fuentes.

## Automatización (GitHub Actions)

Flujo en GitHub Actions con dos disparadores:

1. **Push a `main`** — ejecuta el pipeline automáticamente.
2. **Manual (`workflow_dispatch`)** — permite lanzarlo a demanda desde la pestaña Actions.

Pasos del pipeline (`.github/workflows/deploy.yml`):

| Paso | Detalle |
| --- | --- |
| Checkout | Código de la rama `main` |
| Runtime | **Node.js 24** (con caché de npm) |
| Instalación | **`npm ci`** (reproducible, con lockfile) |
| Validación | `npm run lint`, `npm run typecheck` y `npm test --if-present` |
| Configurar Pages | `actions/configure-pages` expone `base_path` |
| Build | `npm run build` con `NEXT_PUBLIC_BASE_PATH` = subruta de Pages |
| Verificación | `npm run check:export` valida `out/` (`.nojekyll`, enlaces y recursos con el prefijo) |
| Artefacto | Subida de `out/` con `actions/upload-pages-artifact` |
| Despliegue | Job separado con `actions/deploy-pages` y permisos `pages: write` + `id-token: write` |

`scripts/check-export.mjs` comprueba la salida tanto con prefijo vacío (localhost) como con la subruta de GitHub Pages, y puede lanzarse a mano con `NEXT_PUBLIC_BASE_PATH` o `--base-path=<subruta>`.

## Publicación manual (resumen)

1. Verificar que `NEXT_PUBLIC_BASE_PATH` refleja la subruta del proyecto en Pages.
2. Ejecutar localmente `npm ci`, `npm run lint`, `npm run typecheck` y `npm run build`.
3. Comprobar el resultado en local (ver abajo).
4. Fusionar/pushear a `main` o lanzar el workflow manualmente desde la pestaña Actions.

> Los subagentes **no hacen commit ni push**: entregan los cambios al coordinador, que valida y publica.

## Comprobaciones de rutas y recursos

Deben realizarse en **ambos** entornos antes de dar por buena la publicación:

- **Localhost**: todas las nueve rutas, el menú y el CTA navegan; el ancla `#inscripcion` llega a su sección; imágenes y fuentes cargan.
- **Bajo la subruta de GitHub Pages**: lo mismo con `NEXT_PUBLIC_BASE_PATH` aplicado — sin enlaces rotos a raíz, sin assets 404 por rutas absolutas.
- Además: `npm run lint`, `npm run typecheck` y `npm run build` sin errores, y revisión responsive en 390 / tableta / 1440.

## URL del proyecto

El destino configurado es [alexx00124.github.io/olympus-basketball-club](https://alexx00124.github.io/olympus-basketball-club/). Comprueba el resultado del job **Desplegar** en [GitHub Actions](https://github.com/alexx00124/olympus-basketball-club/actions) antes de compartir un cambio con los clientes.
