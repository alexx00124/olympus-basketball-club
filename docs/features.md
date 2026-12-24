# Funcionalidades

Detalle funcional por ruta. La estructura de carpetas y el flujo de datos están en [architecture.md](architecture.md); la apariencia, en [design-system.md](design-system.md).

## Navegación global

Presente en todas las rutas (cabecera) y reforzada en el pie:

| Elemento | Destino |
| --- | --- |
| Inicio | `/` |
| Nosotros | `/nosotros/` |
| Equipo | `/equipo/` |
| Trayectoria | Botón que abre el desplegable de las cinco secciones deportivas y editoriales |
| Contacto | `/contacto/` |
| Inscripciones | `/contacto/#inscripcion` |
| CTA | llamada a la acción principal hacia la inscripción (`/contacto/#inscripcion`) |

- En escritorio el menú es horizontal y el CTA dorado queda a la vista. En móvil y tableta, el botón **Menú** abre la navegación y el CTA.
- El ancla `#inscripcion` debe hacer scroll a la sección de formulario al llegar desde cualquier ruta.

## Rutas

### `/` — Inicio
Portada: identidad del club, destacados de Trayectoria y acceso a inscripción. Enlace a las demás secciones.

### `/nosotros/`
Presentación institucional del club (historia, misión, valores). El contenido proviene de `src/content/`; si falta texto oficial, se muestra estado pendiente.

### `/equipo/`
Cuerpo técnico y deportivo. Sin datos oficiales disponibles → estados vacíos; no se inventan nombres ni roles.

### `/contacto/#inscripcion`
Datos de contacto del club y **formulario de inscripción local** (ver abajo).

### Grupo `/trayectoria/`
Cinco páginas alimentadas por consultas locales tipadas. Este es el orden del desplegable:

- `/trayectoria/logros-individuales/` — premiaciones y marcas personales.
- `/trayectoria/logros-colectivos/` — títulos y logros de equipo.
- `/trayectoria/deportistas/` — únicamente foto, nombre y altura de los perfiles aprobados.
- `/trayectoria/noticias/` — noticias y experiencias diferenciadas en una composición editorial.
- `/trayectoria/galeria/` — cuadrícula asimétrica, ampliación de fotos y videos públicos configurados.

Cada listado debe degradar a estado vacío cuando no haya registros, sin rellenar con datos de ejemplo.

## Formulario de inscripción

Comportamiento acordado (100 % cliente, sin backend):

1. El usuario completa nombre, teléfono, categoría, plan y, si quiere, observaciones. Los selectores indican si las opciones oficiales siguen pendientes.
2. Tras validar los campos, la página prepara un mensaje. El usuario puede copiarlo o abrirlo en **WhatsApp** o **correo** cuando el canal oficial esté configurado.
3. La web no guarda ni envía el mensaje por su cuenta. Al abrir un canal externo, los datos del mensaje se pasan a ese canal; el usuario confirma el envío desde la aplicación elegida.

Esto mantiene la compatibilidad con la exportación estática. La hoja de ruta de una futura etapa está en [roadmap.md](roadmap.md).

## Contenido y estados

- El contenido institucional y editorial proviene de `src/content/` mediante exportaciones locales tipadas.
- Regla de oro: **sin datos inventados**. Donde falte información oficial se muestra un estado vacío/pendiente coherente con el design system.
- Imágenes locales en `public/images` con texto alternativo; los reproductores externos se activan al elegir un video.
