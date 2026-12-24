# AGENTS — convenciones del proyecto Olympus

Guía para agentes y colaboradores. El *cómo instalar y ejecutar* está en [README.md](README.md); el detalle funcional y de despliegue, en [docs/](docs/). Aquí solo convenciones, comandos y criterios.

## Convenciones

- **Idioma**: toda la interfaz y la documentación en español.
- **Stack**: Next.js 16 App Router, React 19, TypeScript `strict`, Tailwind CSS 4, Lucide React. No introducir librerías de UI ni iconos ajenas a las acordadas.
- **Exportación estática**: el sitio debe seguir siendo compatible con `output: export`. Prohibido usar APIs de servidor (route handlers con I/O, SSR dinámico, `next/image` con optimización en servidor). Imágenes sin optimizar (`unoptimized`) y rutas con `trailingSlash`.
- **Prefijo de ruta**: respetar `NEXT_PUBLIC_BASE_PATH` en enlaces, recursos y assets; nada de rutas absolutas a raíz sin considerar la subruta.
- **Modularidad**: implementar en `src/app/(public)`, `src/features/`, `src/components/` y `src/content/`. Las consultas de contenido son exportaciones locales tipadas; no hay llamadas de red en la demo.
- **Sin datos inventados**: si falta información oficial (biografías, estadísticas, noticias, fechas), mostrar estado pendiente o vacío. Nunca fabricar cifras, nombres ni resultados.
- **Diseño**: conservar la composición de Figma (390 / tableta / 1440), la paleta navy/gold/white y las tipografías Inter y Barlow Condensed Bold. Assets en `public/images` (servidos bajo `/images`); fuentes OFL locales.
- **Alcance por tarea**: editar solo los archivos acordados en la tarea; reportar archivos modificados, comprobaciones ejecutadas y bloqueos.
- **Publicación centralizada**: los subagentes entregan sus cambios sin `commit` ni `push`. El coordinador valida e integra y publica cuando el usuario lo autoriza.

## Comandos

```bash
npm ci                   # instalación reproducible
npm run dev              # desarrollo
npm run lint             # lint
npm run typecheck        # tipos (strict)
npm run build            # build + export estático
npm run check:export     # verifica out/ y la subruta (localhost y GitHub Pages)
```

## Criterios de aceptación

1. Las nueve rutas existen y el menú (Inicio, Nosotros, Equipo, Trayectoria, Contacto e Inscripciones) y el CTA navegan correctamente, también bajo la subruta de GitHub Pages.
2. El build de exportación estática termina sin errores y sirve HTML con `trailingSlash`.
3. `npm run lint` y `npm run typecheck` sin errores en los archivos tocados.
4. Responsive verificado en 390 px, tableta y 1440 px; accesibilidad básica (jerarquía de encabezados, texto alternativo, foco visible, contraste de la paleta).
5. El formulario de inscripción prepara WhatsApp/correo o copia el mensaje, y no almacena datos.
6. No hay datos inventados: los huecos de información usan estados vacíos/pendientes.
7. Los recursos (imágenes de `public/images`, fuentes) resuelven también con `NEXT_PUBLIC_BASE_PATH` aplicado.

Comprobaciones que **deben** quedar registradas como ejecutadas solo si realmente se corrieron; distinguir siempre lo observado en código de lo que falta verificar en navegador.
