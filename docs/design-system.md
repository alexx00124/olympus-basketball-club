# Design system

Base visual del sitio. La paleta y las fuentes compartidas se definen en `src/app/globals.css` y `src/app/layout.tsx`.

## Fuente de diseño

- [Figma](https://www.figma.com/design/HzVJRyDR8GaPAMdhyp84wm) es la referencia de composición a **390 px (móvil)** y **1440 px (escritorio)**. **768 px** es un tamaño adicional de prueba para tabletas.
- La adaptación HTML/CSS del ZIP es una referencia local, no una exportación nativa. El ZIP no trae el `.fig`; el acceso desde el entorno al archivo remoto devolvió 403. Las capturas compartidas son la referencia directa para el menú y la marca.
- El encabezado combina el emblema y el wordmark recuperados de los originales, con el rótulo **CLUB DE BALONCESTO** en texto dorado.

## Paleta

Tres colores de marca, sin colores extra no aprobados:

| Rol | Nombre | Uso |
| --- | --- | --- |
| Fondo oscuro / texto fuerte | **Navy `#0A1931`** | Cabecera, pie, secciones oscuras, texto sobre claro |
| Acento | **Gold `#D4AF37`** | CTAs, destacados, iconos de énfasis, subrayados |
| Texto sobre oscuro | **White `#FFFFFF`** | Texto sobre navy |
| Fondo editorial | **Paper `#F5F4F0`** | Secciones claras y menú desplegable |

Reglas de uso:

- Sobre dorado, usar texto navy; para rótulos sobre fondos claros, usar la variante `gold-dark`.
- Respetar contraste suficiente entre texto y fondo en ambos esquemas (navy sobre white, white sobre navy).
- Estados de foco y hover visibles, coherentes con la paleta.

## Tipografía

| Uso | Familia | Notas |
| --- | --- | --- |
| Texto corrido y UI | **Inter** | Cuerpo, párrafos, listas, formularios |
| Titulares y display | **Barlow Condensed Bold** | Encabezados, cifras, rótulos de sección |

- Ambas fuentes son de licencia **OFL** y se sirven **localmente** (sin dependencias de CDNs externos).
- Definir escalas tipográficas por tokens (h1…h6, cuerpo, pequeño) en lugar de tamaños sueltos; usar unidades responsivas entre 390 y 1440.
- Jerarquía de encabezados semántica (`h1` único por página, sin saltos) como parte de la accesibilidad básica.

## Iconos

- **Lucide React** como única librería de iconos.
- Tamaño y color heredados de tokens; `aria-hidden` cuando el icono es decorativo y etiqueta accesible cuando aporta significado.

## Layout y responsive

- Puntos de quiebre de Tailwind; revisar la composición a 390, 768 y 1440 px.
- Contenedores con ancho máximo consistente; espaciados por tokens de escala, no valores arbitrarios repetidos.
- Menú: navegación completa en escritorio, patrón de cierre/menú móvil en 390 sin tapar el CTA principal.
- Imágenes con relación de aspecto estable y `object-fit` para evitar saltos de layout; recursos en `public/images` compatibles con `NEXT_PUBLIC_BASE_PATH`.

## Accesibilidad mínima

- Revisar el contraste de textos, iconos y foco sobre fondos claros y oscuros.
- Estados de foco visibles, orden de tabulación lógico, enlaces y botones con texto claro.
- Texto alternativo en imágenes informativas; iconos decorativos ocultos para lectores de pantalla.
