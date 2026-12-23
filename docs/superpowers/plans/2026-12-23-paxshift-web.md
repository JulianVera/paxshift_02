# Web de Paxshift: plan de implementación

> **Para agentes:** SUB-SKILL REQUERIDA: `superpowers:executing-plans`. Los pasos usan casillas (`- [ ]`) para el seguimiento.

**Objetivo:** construir el sitio comercial de Paxshift según `docs/superpowers/specs/2026-12-23-paxshift-web-design.md`.

**Arquitectura:** una página estática de Astro compuesta por seis secciones independientes, más una 404. Los datos compartidos viven en `src/data/site.ts` y el sistema visual en `src/styles/tokens.css`.

**Stack:** Astro 7.5.3, TypeScript 6.0.3, CSS nativo, Playwright 1.66.1 y axe 4.14.1.

**Nota:** este plan no incluye código de implementación, a diferencia del formato habitual de la skill. Julián pidió no generar código antes de aprobarlo.

## Restricciones globales

- Todo el contenido público en inglés. El copy sale de la spec, sección 5, y del brief, sección 4.2.
- Sin resultados, clientes, testimonios ni certificaciones inventados. KIU Systems no se menciona sin autorización.
- Sin formulario, backend ni JavaScript propio en el navegador.
- Solo las cinco dependencias de la spec, con versión exacta.
- No modificar `PAXSHIFT_WEB_BRIEF.md`. No acceder a otros proyectos. No desplegar ni crear remotos.
- Commits convencionales, uno por tarea como mínimo.
- En cada tarea, la prueba se escribe primero y debe fallar por el motivo esperado antes de implementar.

---

## Tarea 1: Base del proyecto (fase 1)

**Archivos**
- Crear: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `playwright.config.ts`
- Crear: `src/data/site.ts`, `src/styles/tokens.css`, `src/styles/global.css`
- Crear: `src/layouts/BaseLayout.astro`, `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro`, `src/components/ButtonLink.astro`
- Crear: `src/pages/index.astro`
- Prueba: `tests/home.spec.ts`

**Interfaces que produce**
- `site.contact: { email?: string; linkedin?: string }`
- `site.navigation: { label: string; href: string }[]`
- `site.seo: { title: string; description: string }`
- `BaseLayout`: props `title`, `description`; contenido por slot
- `ButtonLink`: props `href`, `variant: "primary" | "secondary"`; texto por slot

**Scripts:** `dev`, `build`, `preview`, `check`, `test` (excluye `@release`) y `test:release` (solo `@release`).

- [ ] Inicializar Git local, sin remoto, y hacer un primer commit con el brief y estos documentos
- [ ] Instalar las cinco dependencias, y Chromium y WebKit para Playwright
- [ ] Configurar Playwright: Chromium en 360, 390, 768 y 1440 px, WebKit en 390 px, contra el build servido con `preview`
- [ ] Escribir pruebas: `lang="en"`, título, skip link como primer foco, navegación con sus tres enlaces y CTA, sin desplazamiento horizontal
- [ ] Ejecutar `npm test` y confirmar que fallan porque la página está vacía
- [ ] Implementar datos, tokens, layout, header, footer y botón
- [ ] Ejecutar `npm run check`, `npm run build` y `npm test`; todo debe pasar
- [ ] Commit: `chore: set up Astro site foundation`

## Tarea 2: Hero (fase 2)

**Archivos**
- Crear: `src/sections/Hero.astro`, `src/assets/hero.*` (recurso visual protagonista, sin marcas de terceros)
- Modificar: `src/pages/index.astro`, `tests/home.spec.ts`

**Consume:** `ButtonLink`

- [ ] Escribir pruebas: un único H1 con el texto del brief; una imagen con texto alternativo; H1, descripción y "Let's talk" dentro de la primera pantalla de 390 x 844 px; "See our services" apunta a `#services`
- [ ] Confirmar que fallan
- [ ] Implementar la sección
- [ ] Ejecutar `npm run check` y `npm test`; todo debe pasar
- [ ] Commit: `feat: add hero section`

## Tarea 3: Business areas, "Where we help airlines" (fase 2)

**Archivos**
- Crear: `src/sections/BusinessAreas.astro`
- Modificar: `src/pages/index.astro`, `tests/home.spec.ts`

- [ ] Escribir pruebas: `#services` tiene el H2 "Where we help airlines" y tres H3 en el orden del brief; cada área muestra sus equipos, el texto de apoyo del brief y una lista de tres trabajos; la sección no contiene enlaces ni botones
- [ ] Confirmar que fallan
- [ ] Implementar la sección con el copy de la spec. Composición abierta, según jerarquía, legibilidad y claridad comercial
- [ ] Incorporar el logo y el color de acento si ya fueron entregados, y comprobar contraste AA
- [ ] Comprobar que las tres áreas tienen el mismo peso visual y se distinguen al recorrer la página rápidamente
- [ ] Ejecutar `npm run check` y `npm test`; todo debe pasar
- [ ] Capturar pantallas en los cuatro anchos y corregir lo que se vea mal
- [ ] Commit: `feat: add business areas section`

## Tarea 3b: Iteración visual de header, Hero y Business areas (fase 2)

Aplica el concepto aprobado y el kit de imágenes (spec, sección 4). No cambia el copy aprobado ni otras secciones.

**Archivos**
- Crear: `src/assets/images/paxshift/*.png` (kit entregado), `docs/reference/` (mockup e instrucciones)
- Modificar: `src/styles/tokens.css`, `src/components/SiteHeader.astro`, `src/components/ButtonLink.astro`, `src/sections/Hero.astro`, `src/sections/BusinessAreas.astro`, `tests/home.spec.ts`

- [ ] Escribir pruebas: el Hero muestra la fotografía con su texto alternativo, cargada con prioridad; muestra el tagline; la línea coral está oculta para tecnologías de asistencia y no recibe clics; cada área de Business areas tiene su fotografía con texto alternativo
- [ ] Confirmar que fallan
- [ ] Aplicar tokens de color, header, Hero con recorte orgánico y línea coral, y Business areas con fotografías
- [ ] Ejecutar `npm run check` y `npm test`; todo debe pasar
- [ ] Capturar pantallas a 360, 390, 768 y 1440 px; comprobar que la línea no cruza texto y que el recorte preserva rostro, manos y tablet
- [ ] Commit: `feat: apply approved visual direction to header, hero and business areas`

**PAUSA: Julián revisa la dirección visual. No se avanza a la tarea 4 sin su aprobación.** La fase 2 se cierra con el logo incorporado.

## Tarea 4: Capabilities y How we work (fase 3)

**Archivos**
- Crear: `src/sections/Capabilities.astro`, `src/sections/HowWeWork.astro`
- Modificar: `src/pages/index.astro`, `tests/home.spec.ts`

- [ ] Escribir pruebas: las tres capacidades con su encabezado; `#how-we-work` contiene una lista ordenada de tres pasos en el orden del brief
- [ ] Confirmar que fallan
- [ ] Implementar ambas secciones. How we work queda después del lugar reservado a Experience
- [ ] Ejecutar `npm run check` y `npm test`; todo debe pasar
- [ ] Comparar el copy con el brief y la spec, frase por frase
- [ ] Commit: `feat: add capabilities and collaboration sections`

## Tarea 5: Experience y Contact (fase 4)

**Archivos**
- Crear: `src/sections/Experience.astro`, `src/sections/Contact.astro`
- Modificar: `src/data/site.ts`, `src/pages/index.astro`, `tests/home.spec.ts`

**Consume:** `site.contact`, `ButtonLink`

- [ ] Escribir pruebas: `#experience` incluye la atribución de la spec; `#contact` muestra solo los destinos definidos; no existe ningún `<form>`; todas las anclas internas tienen destino
- [ ] Escribir la prueba `@release`: existe al menos un email o una URL de LinkedIn
- [ ] Confirmar que fallan
- [ ] Implementar ambas secciones con los datos entregados por Julián. Si no hay ejemplos autorizados, Experience va solo con texto
- [ ] Ejecutar `npm run check` y `npm test`; todo debe pasar
- [ ] Ejecutar `npm run test:release`. Si falla por falta de contacto, informarlo como bloqueo de publicación
- [ ] Abrir los destinos de contacto y comprobar que son los correctos
- [ ] Commit: `feat: add experience and contact sections`

## Tarea 6: Metadata, 404 y QA final (fase 5)

**Archivos**
- Crear: `src/pages/404.astro`, `public/favicon.svg` (derivado del logo entregado)
- Modificar: `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `tests/home.spec.ts`

- [ ] Escribir pruebas: descripción y Open Graph presentes; la 404 enlaza a `/`; axe sin infracciones `wcag2a`, `wcag2aa`, `wcag21a` y `wcag21aa` en todos los anchos; sin etiquetas `<script>` ejecutables; sin errores de consola
- [ ] Confirmar que fallan las pruebas de lo que todavía no existe
- [ ] Implementar la metadata, la 404 y el favicon. Configurar `site` y la URL canónica solo si hay dominio
- [ ] Ejecutar `npm run check`, `npm run build`, `npm test` y `npm run test:release`
- [ ] Recorrer la página completa con teclado y con movimiento reducido
- [ ] Revisar capturas de los cuatro anchos
- [ ] Contrastar el resultado con la sección 7 del brief, criterio por criterio
- [ ] Commit: `feat: add metadata, 404 page and accessibility checks`
- [ ] Entregar resumen de cambios, pendientes y límites de las pruebas. No desplegar

---

## Datos que debe entregar Julián

| Dato | Tarea |
|---|---|
| Logo en SVG y, si existen, tokens oficiales de color | 3b |
| Imagen definitiva del Hero, con derechos y sin marcas de terceros, si reemplaza a la propuesta | 3 |
| Autorización para nombrar a KIU Systems y ejemplos publicables | 5 |
| Email y/o URL de LinkedIn | 5 |
| Dominio final | 6 |
