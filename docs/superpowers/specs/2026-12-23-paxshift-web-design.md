# Web de Paxshift: especificación de diseño

**Fecha:** 23/12/2026
**Fuente:** `PAXSHIFT_WEB_BRIEF.md` v0.4. Si hay contradicción, prevalece el brief.
**Decisiones aprobadas por Julián:** dirección editorial suiza, stack y arquitectura, plan por fases, CTA secundario "See our services".
**Aprobado después:** contenido de Business areas, Hero con recurso visual aéreo protagonista, composición abierta para Business areas e inicio de la fase 1.
**Iteración visual del 23/12/2026, tarde:** Julián aprobó el concepto `docs/reference/paxshift-desktop-concept.png` y entregó un kit de cuatro fotografías ilustrativas. Reemplaza la dirección visual monocromática para el header, el Hero y Business areas. Detalle en la sección 4. Instrucciones originales: `docs/reference/CURSOR_PROMPT.md` y `docs/reference/README.md`.
**Decisión descartada por Julián:** el concepto "One flight, seen from three sides" y el vuelo ficticio. Las tres áreas son ámbitos de intervención de Paxshift. Business areas siguió primero la dirección editorial "Where we help airlines".
**Referencia del Hero, 23/12/2026, noche:** `docs/reference/hero/`. Compone el titular editorial a la izquierda, el retrato arriba a la derecha, el avión superpuesto y un fragmento ilustrativo de búsqueda. Business areas, el copy aprobado y la arquitectura no cambian. Julián dio el avance visual el 23/12/2026.
**V1 editorial, 23/12/2026, noche:** Julián aprobó la dirección visual actual y pidió una actualización transversal del copy. La audiencia pasa a aerolíneas y agencias de viajes. La dirección visual, las fotografías y la estructura del sitio se conservan, salvo ajustes de composición que exija la longitud del nuevo copy. No se implementa la exploración cinematográfica.

## 1. Objetivo

Un sitio comercial estático, en inglés, que presente a Paxshift como socio de diseño y desarrollo de websites y web applications para aerolíneas y agencias de viajes, y que lleve a una conversación por email o LinkedIn.

Fuera de alcance: backend, formulario, CMS, analítica, multilingüe, productos propios, despliegue y exploración cinematográfica.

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

**Idea:** editorial suiza cálida. Fondo marfil, tipografía negra protagonista, coral como único acento y fotografía integrada con intención. La oferta se lee de forma directa, sin metáforas que haya que interpretar.

### Concepto aprobado y kit de imágenes

- **Referencia:** `docs/reference/paxshift-desktop-concept.png`. Orienta la composición; no se incrusta como imagen ni se copian sus textos donde difieran del copy aprobado.
- **Imágenes:** `src/assets/images/paxshift/`, fuera de `public/` para que Astro genere variantes AVIF y WebP. Son fotografías generadas, ilustrativas: no representan clientes, casos, personal de Paxshift ni software entregado. Las interfaces que se ven son ficticias.

| Archivo | Uso | Texto alternativo |
|---|---|---|
| `hero-passenger.png` | Hero | A traveler looking toward the departure area in an airport terminal |
| `hero-aircraft.png` | Hero | An aircraft at an airport gate with ground service equipment |
| `online-sales-booking.png` | Online sales & booking | Traveller searching for flights on a laptop |
| `passenger-self-service.png` | Customer self-service | Passenger checking her phone in an airport terminal |
| `airline-operations.png` | Travel operations | Customer service agent working on an operations dashboard |
| `capabilities-team.png` | Capabilities | Two colleagues reviewing a website on a laptop in an airport terminal |
| `experience-check-in.png` | Experience | An airline agent assisting a passenger at a check-in counter |

- **Logo:** el del mockup es una aproximación, no un activo de marca. Hasta recibir el original, el header usa el wordmark "Paxshift" en texto.

### Header

Wordmark a la izquierda; Services, Experience, How we work y "Let's talk" agrupados a la derecha en escritorio. En móvil: wordmark y "Let's talk" en la primera fila, los tres enlaces en la segunda. Sin menú desplegable.

### Hero

Referencia: `docs/reference/hero/hero-desktop-concept.png` y `hero-mobile-concept.png`. El HTML de esa carpeta es una guía aproximada, no el sitio.

- **Copy:** el de la sección 4.2 del brief v0.4. Eyebrow: "Digital design & development for air travel". H1: "Better digital channels for air travel." Descripción: "We design and build websites and web applications for airlines and travel agencies, supporting online sales, customer self-service and everyday operations." Conserva "Let's talk", "See our services" y el tagline. El eyebrow va encima del H1.
- **Escritorio:** titular enorme a la izquierda; retrato arriba a la derecha; avión abajo, superpuesto al retrato; fragmento compacto de búsqueda entre el texto y las fotos. El CTA del header sigue siendo el enlace subrayado existente.
- **Móvil y tablet:** primero el texto y los CTA; después un collage independiente con retrato, fragmento de interfaz y avión.
- **Interfaz ilustrativa:** no es interactiva. `role="img"` y la descripción "Illustrative, non-interactive flight search interface". Origen y destino son genéricos.
- **Línea coral:** SVG decorativo, con nodos, oculto para tecnologías de asistencia. Conecta el collage sin cruzar el rostro, el texto ni los controles de la interfaz de muestra. Recorridos distintos para escritorio y para anchos menores.
- **Carga:** `<Picture>` en AVIF y WebP. El retrato usa `priority`. Las fotos de Business areas no se reutilizan en el Hero.

### Color

| Token | Valor | Uso |
|---|---|---|
| `--color-paper` | `#faf6f0` | Fondo marfil |
| `--color-ink` | `#111111` | Texto y líneas principales |
| `--color-muted` | `#5a5550` | Texto secundario (6,8:1 sobre marfil) |
| `--color-line` | `#d9d2c8` | Líneas finas |
| `--color-accent` | `#ee6b5b` | Coral: CTA principal, línea decorativa |

El coral del mockup con texto blanco da 3,05:1 y no cumple AA. El CTA principal usa texto negro sobre coral (6,2:1). El coral nunca se usa para texto sobre marfil. Si llegan tokens oficiales de marca, reemplazan a estos.

### Business areas: "Where we help travel businesses"

**Función:** que un decisor de una aerolínea o de una agencia de viajes reconozca su área y entienda qué puede encargarle a Paxshift.

Cada área tiene los mismos cuatro elementos, en este orden:

1. **Área:** el encabezado del brief, como H3.
2. **Equipos:** a quién le resulta relevante. Los rótulos de equipos se conservan porque aplican a ambos tipos de organización.
3. **Propuesta:** el texto de apoyo del brief, adaptado para aerolíneas y agencias.
4. **Trabajo:** tres ejemplos concretos de lo que Paxshift diseña y desarrolla en esa área. Se conservan los ejemplos de la industria aérea.

**Composición según el concepto aprobado:** en escritorio, cada área es una fila con la fotografía a la izquierda, el área, sus equipos y su propuesta en el centro, y los ejemplos a la derecha. En móvil, la fotografía encabeza cada área a todo el ancho. Las fotos se cargan de forma diferida. Criterios, en orden:

1. **Jerarquía:** las tres áreas se distinguen al recorrer la página rápidamente.
2. **Legibilidad:** el contenido se lee con comodidad en los cuatro anchos.
3. **Claridad comercial:** cada decisor encuentra su área, su equipo y lo que puede encargar.

- Las áreas no son enlaces: no existen páginas de detalle.
- Business areas responde dónde ayuda Paxshift. Capabilities, a continuación, responde qué servicios presta.

### Capabilities

Continúa Services, sin ancla propia. H2: "Designed for travel. Built for your business." Tres capacidades, en el orden del brief, cada una con H3 y el texto de apoyo. El copy de web applications habla de customer journeys y travel workflows. Composición editorial aprobada el 23/12/2026: en escritorio, el titular y la fotografía `capabilities-team.png` ocupan la izquierda y las tres capacidades se apilan a la derecha, separadas por líneas. Una línea coral decorativa une la fotografía con la tercera capacidad. En tablet y móvil: titular, fotografía, línea compacta y capacidades apiladas. Sin enlaces. No reutiliza las fotos de Business areas.

### Experience

Ancla `#experience`. H2: "We understand air travel from the inside." El texto de apoyo del brief conserva la experiencia previa en software y sistemas de aerolíneas. Dos ámbitos de trayectoria profesional, aprobados el 23/12/2026:

| Ámbito | Apoyo |
|---|---|
| Airline passenger services | Booking, manage booking and check-in. |
| Airline systems & operations | Reservation systems and operational tools. |

Atribución exacta: "This experience comes from our team members' previous roles. It does not represent Paxshift client work." Fotografía `experience-check-in.png` con el rótulo "Illustrative image." En escritorio, el texto va a la izquierda y la foto a la derecha. En tablet y móvil, el texto precede a la foto. Esos ámbitos describen roles previos del equipo; no son clientes, casos ni un PSS de Paxshift. KIU Systems no se menciona.

### How we work

Ancla `#how-we-work`. H2: "Built together." El texto de apoyo del brief y una lista ordenada de tres pasos, con el copy de la sección 5. En escritorio, el encabezado y el apoyo van en una fila y los pasos en tres columnas. En tablet y móvil, todo se apila. Experience va antes de esta sección. El espacio vertical se ajusta para relacionarla con Experience, sin cambiar los tres pasos ni su copy.

### Contact

Ancla `#contact`. Único bloque a color pleno, fondo ink. H2: "Let's talk about your next digital project." y el apoyo del brief. Sin formulario. Los CTA "Email us" y "Connect on LinkedIn" se renderizan solo cuando `site.contact` tiene un email o una URL verificados. Un destino vacío no se muestra. El email, si existe, también aparece como texto visible.

### Requisitos permanentes de las imágenes

Toda imagen publicada se relaciona con la industria aérea, tiene derechos de uso y no muestra marcas, libreas ni logos de aerolíneas sin autorización, porque sugerirían una relación comercial inexistente. La fotografía de referencia con librea de Lufthansa entregada antes no se publica.

### Sistema visual

- **Color:** ver la tabla de color. Contact es el único bloque a color pleno.
- **Tipografía:** Schibsted Grotesk variable, una sola familia, a confirmar junto al logo. H1 fluido de 40 a 88 px; texto base de 18 px, nunca menor de 16 px en párrafos.
- **Grid:** 4 columnas hasta 767 px, 8 desde 768 px y 12 desde 1024 px. Ancho máximo de 1360 px. Todo alineado a la izquierda.
- **Espacio:** escala de 4, 8, 16, 24, 40, 64, 104 y 168 px.
- **Superficies:** líneas, espacio y planos de color. Sin sombras ni degradados decorativos.
- **Movimiento:** hover, foco y desplazamiento suave, solo con `prefers-reduced-motion: no-preference`.

## 5. Copy

Se usa el copy de la sección 4.2 del brief v0.4, salvo "See our services" en lugar de "Explore our work".

Textos de la V1 editorial. Julián aprobó la dirección visual y pidió esta ampliación de audiencia el 23/12/2026:

| Lugar | Texto |
|---|---|
| Hero, eyebrow | Digital design & development for air travel |
| Hero, H1 | Better digital channels for air travel. |
| Hero, descripción | We design and build websites and web applications for airlines and travel agencies, supporting online sales, customer self-service and everyday operations. |
| Business areas, H2 | Where we help travel businesses |
| Business areas, apoyo | We design and build websites and web applications for the teams that sell, serve and operate. |
| Online sales & booking, apoyo | Design clearer search, booking and purchase experiences aligned with how your airline or travel agency sells. |
| Online sales & booking, equipos | For commercial and e-commerce teams |
| Online sales & booking, trabajo | Flight search and booking flows / Fare and ancillary presentation / Destination and campaign pages |
| Customer self-service, apoyo | Make it easier for customers to manage their journeys, access information and complete common tasks. |
| Customer self-service, equipos | For digital channel and customer experience teams |
| Customer self-service, trabajo | Manage-booking journeys / Check-in experiences / Travel information and service updates |
| Travel operations, apoyo | Build web applications that help airline and agency teams work with the right information and simpler workflows. |
| Travel operations, equipos | For operations and customer service teams |
| Travel operations, trabajo | Staff-facing web applications / Operational dashboards / Customer service tools |
| Capabilities, H2 | Designed for travel. Built for your business. |
| Capabilities, web applications | Tools and interfaces shaped around customer journeys, business rules and travel workflows. |
| Experience, H2 | We understand air travel from the inside. |
| Paso 1, Understand the challenge | We start with your commercial goals, the people involved and the systems already in place. |
| Paso 2, Design the solution | We agree on priorities and shape the experience with your team. |
| Paso 3, Build and refine | We develop within the agreed scope and refine with your team's feedback. |
| Experience, ámbito 1 | Airline passenger services — Booking, manage booking and check-in. |
| Experience, ámbito 2 | Airline systems & operations — Reservation systems and operational tools. |
| Experience, atribución | This experience comes from our team members' previous roles. It does not represent Paxshift client work. |
| Experience, rótulo | Illustrative image. |
| Contact, H2 | Let's talk about your next digital project. |
| 404 | This page doesn't exist. / Go to the home page |
| Título de la página | Paxshift \| Digital design & development for air travel |
| Descripción | Paxshift designs and builds websites and web applications for airlines and travel agencies, supporting online sales, customer self-service and everyday operations. |

Los ejemplos de trabajo describen el diseño y desarrollo de interfaces y aplicaciones web. No implican proveer un motor de reservas o un PSS, ni garantizar integraciones con sistemas core. Tampoco se presentan como proyectos ya realizados.

KIU Systems no se menciona hasta tener autorización explícita. Los ejemplos de trabajo previo se agregan únicamente si están autorizados y rotulados.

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
- El copy público y los metadatos nombran a aerolíneas y agencias de viajes, y no limitan la audiencia a aerolíneas.
- Experience conserva la experiencia previa en software de aerolíneas y la atribución de que no representa trabajo de clientes de Paxshift.
