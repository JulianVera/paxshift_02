# Despliegue en GitHub Pages: especificación

**Fecha:** 23/12/2026  
**Pedido:** configurar este repo para publicarlo en GitHub Pages.  
**Decisiones aprobadas por Julián:** repo nuevo `paxshift_02`; URL `https://julianvera.github.io/paxshift_02/`; por ahora solo configurar, sin publicar; GitHub Actions con la action oficial de Astro; `base` `/paxshift_02` solo en CI.

Esta spec cubre el despliegue. No reabre el diseño del sitio en `docs/superpowers/specs/2026-12-23-paxshift-web-design.md`.

## 1. Objetivo

Dejar el repositorio listo para que, cuando `main` esté lista y Julián lo autorice, un push publique el sitio estático en GitHub Pages.

**Ahora:** agregar la configuración en el repo local.  
**Después, con autorización explícita:** crear el remoto, activar Pages, subir `main` y comprobar la URL pública.

## 2. Destino

| Dimensión | Decisión |
|---|---|
| Cuenta | `JulianVera` |
| Repositorio | `JulianVera/paxshift_02` (todavía no existe; el workspace local no tiene remoto) |
| Visibilidad | público, requisito habitual de GitHub Pages en cuenta personal |
| URL | `https://julianvera.github.io/paxshift_02/` |
| Prototipo anterior | no se toca `JulianVera/paxshift` ni `https://julianvera.github.io/paxshift/` |

## 3. Arquitectura

Workflow: `.github/workflows/deploy.yml`.

**Disparadores**

- `push` a `main`
- `workflow_dispatch`

**Permisos**

- `contents: read`
- `pages: write`
- `id-token: write`

**Jobs**

1. `build` en `ubuntu-latest`: `actions/checkout@v7` y `withastro/action@v6`.
2. `deploy` en `ubuntu-latest`, entorno `github-pages`: `actions/deploy-pages@v5`.

**Action de Astro**

- Detecta npm por `package-lock.json`.
- Corre `npm run build`.
- Publica `dist/`.
- `node-version`: `22`, alineado con `engines` (`>=22.23.4`).
- El primer build necesita red: la Fonts API descarga Schibsted Grotesk.

No se usa rama `gh-pages`. No se commitea `dist/`.

## 4. Configuración de Astro

En `astro.config.mjs`:

- `site`: `https://julianvera.github.io`
- `base`: `/paxshift_02` solo si `process.env.GITHUB_ACTIONS === "true"`; en caso contrario `/`

Así `astro dev`, `astro preview` y Playwright siguen en la raíz. En CI, CSS, imágenes, fuentes y anclas (`#services`, `#experience`, `#how-we-work`, `#contact`, `#main`) se resuelven bajo `/paxshift_02/`. El enlace de marca del header usa `import.meta.env.BASE_URL`, para que en Pages apunte a `/paxshift_02/` y en local siga en `/`.

Los tests de Playwright no cambian: siguen contra `http://localhost:4399`.

## 5. Fuera de alcance en esta etapa

- Crear el repositorio en GitHub
- Agregar el remoto
- Push
- Activar GitHub Pages en Settings
- Publicar el sitio
- Dominio propio
- Cambiar copy, contacto, diseño o el prototipo anterior
- Esperar a que existan email y LinkedIn verificados: eso bloquea la publicación comercial, no esta configuración

## 6. Publicación posterior (cuando Julián la autorice)

1. Crear el repo público `JulianVera/paxshift_02`.
2. Agregar `origin` y subir el código, con `main` como rama de Pages.
3. En Settings → Pages, source: GitHub Actions.
4. Confirmar que el workflow de `main` termina bien.
5. Abrir `https://julianvera.github.io/paxshift_02/` y revisar home, assets, anclas y 404.

Hasta esa autorización no se crea remoto ni se despliega.

## 7. Verificación de esta etapa

- `npx astro check`
- `npm run build` en local: las rutas del HTML generado quedan en `/`
- Build simulando CI (`GITHUB_ACTIONS=true npm run build`): las rutas quedan bajo `/paxshift_02/`
- El workflow YAML es válido y apunta a `main`

No se verifica la URL pública en esta etapa, porque el sitio no se publica.

## 8. Criterios de aceptación

- Existe `.github/workflows/deploy.yml` con el flujo de la sección 3.
- `astro.config.mjs` define `site` y el `base` condicional de la sección 4.
- Un build local no exige `/paxshift_02`.
- Un build con `GITHUB_ACTIONS=true` genera el sitio para `/paxshift_02/`.
- No hay remoto nuevo, push ni sitio publicado como parte de este cambio.
