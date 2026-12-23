# Paxshift — Visual assets
23/12/2026 · Dirección visual aprobada para Hero y Business areas.

## Contenido

| Archivo | Dimensiones (px) | Uso |
|---|---:|---|
| hero-airline-agent.png | 1122 × 1402 | Hero, fotografía vertical |
| online-sales-booking.png | 1672 × 941 | Online sales & booking |
| passenger-self-service.png | 1672 × 941 | Passenger self-service |
| airline-operations.png | 1672 × 941 | Airline operations |
| reference/paxshift-desktop-concept.png | 962 × 1635 | Referencia de composición; no publicar como UI |

Las cuatro fotografías son imágenes nuevas generadas a partir de la dirección de arte del mockup, no recortes del mismo. Son ilustrativas: no representan clientes, casos reales, personal de Paxshift ni software entregado. Las interfaces visibles son ficticias.

## Integración

1. Descomprimir el ZIP.
2. Copiar el contenido de `Paxshift_Assets/public/images/paxshift/` a `paxshift_02/public/images/paxshift/`.
3. Copiar `reference/` a una carpeta de referencias del proyecto, fuera de `public/`.
4. Usar `CURSOR_PROMPT.md` en la sesión que implementó Hero y Business areas. Vincular el mockup y el brief vigente.
5. Usar el logo original de Paxshift cuando esté disponible. El del mockup es una aproximación visual, no un activo de marca.

## Criterios de diseño

- Fondo marfil, negro y coral como acento (tomar los tokens oficiales si existen; en caso contrario, proponerlos a partir del mockup).
- Tipografía editorial suiza: composición asimétrica, ritmo, titulares y fotografía integrada con intención.
- Hero: usar una máscara o recorte orgánico con CSS; preservar rostro, manos y tablet. Ajustar object-position por breakpoint.
- Business areas: usar las tres fotos horizontales, alineadas con sus respectivas áreas; evitar repetir UI de tarjetas SaaS.
- La línea coral es decoración, no navegación. Implementarla como adorno escalable, sin interferir con texto, contraste ni clics.
- Mantener el contenido público en inglés y la oferta B2B para decisores de aerolíneas. No introducir productos propios ni convertir la web en una aerolínea.
- No incrustar el mockup completo como imagen del sitio: textos, navegación, CTA, grid y elementos decorativos son componentes editables.
- Las imágenes se entregan en PNG original. Optimizar variantes responsivas WebP/AVIF con el flujo existente antes de producción. Reservar dimensiones para evitar saltos de layout; carga prioritaria para el hero y diferida para las demás cuando corresponda.
- La fotografía acompaña el contenido: usar alt descriptivo en inglés si aporta información, o alt vacío si es estrictamente decorativa.
- No modificar otras secciones hasta aprobar el resultado visual en escritorio y móvil.
