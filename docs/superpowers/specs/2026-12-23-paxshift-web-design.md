# Web de Paxshift: especificación de diseño

**Fecha:** 23/12/2026
**Fuente:** `PAXSHIFT_WEB_BRIEF.md` v0.3. Si hay contradicción, prevalece el brief.
**Decisiones aprobadas por Julián:** dirección editorial suiza, stack y arquitectura, plan por fases, CTA secundario "See our services".
**Aprobado después:** contenido de Business areas, Hero con recurso visual aéreo protagonista, composición abierta para Business areas e inicio de la fase 1.
**Decisión descartada por Julián:** el concepto "One flight, seen from three sides" y el vuelo ficticio. Las tres áreas son ámbitos de intervención de Paxshift. Business areas sigue la dirección editorial "Where we help airlines".

## 1. Objetivo

Un sitio comercial estático, en inglés, que presente a Paxshift como socio de diseño y desarrollo de websites y web applications para aerolíneas, y que lleve a una conversación por email o LinkedIn.

Fuera de alcance: backend, formulario, CMS, analítica, multilingüe, oferta para agencias, productos propios y despliegue.

## 2. Stack

| Paquete | Versión | Tipo |
|---|---|---|
| `astro` | 7.5.3 | producción |
| `typescript` | 6.0.3 | desarrollo |
| `@astrojs/check` | 0.9.12 | desarrollo |
| `@playwright/test` | 1.66.1 | desarrollo |
| `@axe-core/playwright` | 4.14.1 | desarrollo |

- Versiones exactas, sin rangos. Gestor: npm.
- TypeScript queda en 6 porque `@astrojs/check` 0.9.12 declara `^5.0.0 || ^6.0.0`.
- Salida estática. Sin JavaScript propio en el navegador.
- CSS nativo: variables globales y estilos dentro de cada componente.
- `astro check` es el control estático. No se incorpora ESLint.

### Puntos de Astro 7 que condicionan la implementación

- El compilador exige cerrar todas las etiquetas y no corrige HTML mal anidado.
- El espacio entre elementos en línea separados por un salto de línea se elimina. Donde haga falta, se escribe `{" "}`.
- La Fonts API descarga la tipografía en el build y la sirve desde el propio sitio. El primer build necesita conexión.
- Las imágenes locales van en `src/assets/` para que se optimicen; `alt` es obligatorio.
- La minificación puede quitar prefijos CSS. Se fija `vite.build.cssTarget` en `chrome111`, `edge111`, `firefox114`, `safari16.4` e `ios16.4`.

Fuentes: [guía de Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/), [tipografías](https://docs.astro.build/en/guides/fonts/), [imágenes](https://docs.astro.build/en/guides/images/) y el índice público de Context7 para Astro y Playwright. El MCP de Context7 no estaba conectado.

## 3. Arquitectura

Rutas: `/` y la página 404.

| Orden | Sección | Ancla | Componente |
|---|---|---|---|
| 1 | Hero | ninguna | `Hero` |
| 2 | Business areas | `#services` | `BusinessAreas` |
| 3 | Our capabilities | ninguna, continúa Services | `Capabilities` |
| 4 | Industry experience | `#experience` | `Experience` |
| 5 | How we work | `#how-we-work` | `HowWeWork` |
| 6 | Contact | `#contact` | `Contact` |

Navegación: Services, Experience, How we work y el CTA "Let's talk", que lleva a `#contact`. En móvil los tres enlaces ocupan una segunda fila bajo el logo; no hay menú desplegable.

### Archivos y responsabilidades

| Archivo | Responsabilidad |
|---|---|
| `src/data/site.ts` | Contacto, navegación y metadata. Única fuente de esos valores |
| `src/styles/tokens.css` | Color, tipografía, espacio y grid |
| `src/styles/global.css` | Reset, estilos base, foco y movimiento |
| `src/layouts/BaseLayout.astro` | `<head>`, fuente, skip link, header, `<main>` y footer |
| `src/components/SiteHeader.astro` | Logo y navegación |
| `src/components/SiteFooter.astro` | Logo, tagline y año |
| `src/components/ButtonLink.astro` | Enlace con aspecto de botón. Props: `href`, `variant: "primary" \| "secondary"` |
| `src/sections/*.astro` | Una sección cada uno, con su propio copy |

## 4. Dirección visual

**Idea:** editorial suiza, con la tipografía como protagonista. La oferta se lee de forma directa, sin metáforas ni recursos narrativos que haya que interpretar.

### Business areas: "Where we help airlines"

**Función:** que un decisor reconozca su área y entienda qué puede encargarle a Paxshift.

Cada área tiene los mismos cuatro elementos, en este orden:

1. **Área:** el encabezado del brief, como H3.
2. **Equipos:** a quién le resulta relevante dentro de la aerolínea.
3. **Propuesta:** el texto de apoyo del brief, sin cambios.
4. **Trabajo:** tres ejemplos concretos de lo que Paxshift diseña y desarrolla en esa área.

**Composición:** abierta. Se define al diseñar en pantalla y se valida en la pausa de revisión visual. Criterios, en orden:

1. **Jerarquía:** las tres áreas se distinguen al recorrer la página rápidamente.
2. **Legibilidad:** el contenido se lee con comodidad en los cuatro anchos.
3. **Claridad comercial:** cada decisor encuentra su área, su equipo y lo que puede encargar.

- Las áreas no son enlaces: no existen páginas de detalle.
- Business areas responde dónde ayuda Paxshift. Capabilities, a continuación, responde qué servicios presta.

### Imagen

El Hero tiene un recurso visual protagonista relacionado con la industria aérea. Es un requisito, no una opción. No muestra marcas, libreas ni logos de aerolíneas sin autorización, porque sugerirían una relación comercial inexistente.

Referencias entregadas por Julián el 23/12/2026: una fotografía de un avión sobre nubes, con librea de Lufthansa, y una composición tipográfica suiza. Orientan la atmósfera y la composición; no se publican.

### Sistema visual

- **Color:** fondo claro neutro, tinta casi negra, líneas finas grises y un acento tomado del logo. Hasta recibirlo, el acento es igual a la tinta: no se inventa un color de marca. Contact es el único bloque a color pleno.
- **Tipografía:** Schibsted Grotesk variable, una sola familia, a confirmar junto al logo. H1 fluido de 40 a 88 px; texto base de 18 px, nunca menor de 16 px en párrafos.
- **Grid:** 4 columnas hasta 767 px, 8 desde 768 px y 12 desde 1024 px. Ancho máximo de 1360 px. Todo alineado a la izquierda.
- **Espacio:** escala de 4, 8, 16, 24, 40, 64, 104 y 168 px.
- **Superficies:** líneas, espacio y planos de color. Sin sombras ni degradados decorativos.
- **Movimiento:** hover, foco y desplazamiento suave, solo con `prefers-reduced-motion: no-preference`.

## 5. Copy

Se usa el copy de la sección 4.2 del brief sin cambios, salvo "See our services" en lugar de "Explore our work".

Textos nuevos. Julián aprobó los de Business areas como propuesta comercial inicial; el resto queda **a validar**:

| Lugar | Texto |
|---|---|
| Business areas, H2 | Where we help airlines |
| Business areas, apoyo | We design and build websites and web applications for the teams that sell, serve and operate. |
| Online sales & booking, equipos | For commercial and e-commerce teams |
| Online sales & booking, trabajo | Flight search and booking flows / Fare and ancillary presentation / Destination and campaign pages |
| Passenger self-service, equipos | For digital channel and customer experience teams |
| Passenger self-service, trabajo | Manage-booking journeys / Check-in experiences / Travel information and service updates |
| Airline operations, equipos | For operations and customer service teams |
| Airline operations, trabajo | Staff-facing web applications / Operational dashboards / Customer service tools |
| Paso 1, Understand the challenge | We start with your commercial goals, the people involved and the systems already in place. |
| Paso 2, Design the solution | We agree on priorities and shape the experience with your team. |
| Paso 3, Build and refine | We develop within the agreed scope and refine with your team's feedback. |
| Experience, atribución | This experience comes from our team members' previous roles. It does not represent Paxshift client work. |
| 404 | This page doesn't exist. / Go to the home page |
| Título de la página | Paxshift \| Digital design & development for airlines |
| Descripción | Paxshift designs and builds websites and web applications for airlines, supporting online sales, passenger self-service and everyday operations. |

Los ejemplos de trabajo describen el diseño y desarrollo de interfaces y aplicaciones web. No implican proveer un motor de reservas o un PSS, ni garantizar integraciones con sistemas core. Tampoco se presentan como proyectos ya realizados.

KIU Systems no se menciona hasta tener autorización explícita. Experience funciona solo con texto; los ejemplos se agregan únicamente si están autorizados y rotulados.

## 6. Datos faltantes

- `site.ts` admite email y LinkedIn vacíos. Un destino vacío no se muestra: no hay enlaces falsos ni textos provisorios.
- Una prueba de publicación falla si no hay ningún destino de contacto real.
- El email se muestra como texto visible además de ser enlace, porque `mailto:` no funciona en todos los equipos.
- La URL canónica se emite solo cuando exista el dominio final.
- Sin el logo, el header muestra "Paxshift" en texto. Es provisorio y bloquea el cierre de la fase 2.

## 7. Criterios de aceptación

- La primera pantalla de 390 x 844 px muestra audiencia, oferta y "Let's talk" sin desplazarse.
- No hay desplazamiento horizontal en 360, 390, 768 ni 1440 px.
- Un único H1 y niveles de encabezado sin saltos.
- Toda la navegación funciona con teclado y con foco visible.
- axe no informa infracciones WCAG 2.1 A ni AA en ninguno de los cuatro anchos.
- Todas las anclas internas existen.
- El HTML publicado declara `lang="en"` y no incluye JavaScript propio.
- `npm run check` y `npm run build` terminan sin errores.
- Se cumplen además los criterios de la sección 7 del brief.
