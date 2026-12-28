# Curso práctico de GEO para pymes — Webgae

<p>
  <strong>Plataforma formativa estática, gratuita y de código abierto</strong> diseñada y desarrollada para <a href="https://webgae.com/"><strong>Webgae.com</strong></a>. Ayuda a pymes y autónomos en España a auditar, estructurar y medir la presencia de su negocio en buscadores y asistentes de inteligencia artificial (ChatGPT, Gemini, Perplexity y Google AI Overviews).
</p>

<p>
  <a href="https://ximosa.github.io/curso-practico-de-GEO/"><img src="https://img.shields.io/badge/Demo-GitHub%20Pages-0F766E?style=flat-square&logo=githubpages&logoColor=white" alt="Demo en GitHub Pages" /></a>
  <img src="https://img.shields.io/badge/Astro-7.x-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 7" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PDFKit-A4%20Generator-0F172A?style=flat-square" alt="PDFKit" />
  <img src="https://img.shields.io/badge/Arquitectura-100%25%20Est%C3%A1tica-0F766E?style=flat-square" alt="Arquitectura estática" />
</p>

**Demo pública (GitHub Pages):** [https://ximosa.github.io/curso-practico-de-GEO/](https://ximosa.github.io/curso-practico-de-GEO/)  
**Academia impulsada por:** [Webgae.com](https://webgae.com/) · [Servicios de Webgae](https://webgae.com/servicios)

---

## Resumen del proyecto

| Métrica | Valor |
| :--- | :--- |
| **Módulos formativos** | 7 módulos progresivos |
| **Lecciones individuales** | 27 páginas estáticas (~5,3 h / 315 min) |
| **Páginas generadas en build** | 38 HTML estáticos (`index`, módulos, lecciones, recursos, fuentes y `404`) |
| **Materiales descargables** | 7 documentos PDF reales generados automáticamente desde código |
| **Herramientas interactivas** | Auditoría (18 puntos), plantilla citable, 9 prompts editables, plan de 30 días y Cuaderno GEO |
| **Fuentes verificadas** | 8 referencias primarias oficiales (revisión dic. 2026) |
| **Dependencias de servidor** | 0 (sin base de datos, sin autenticación, sin cookies de seguimiento) |

---

## Decisiones de arquitectura e ingeniería

Este proyecto aplica buenas prácticas de **ingeniería frontend, SEO técnico y rendimiento web** para demostrar cómo construir una academia digital rápida, mantenible y coste cero de infraestructura:

- **Fuente única de verdad en TypeScript (`src/data/`):** módulos, lecciones, checklist, prompts, plan de 30 días y fuentes oficiales están tipados y alimentan simultáneamente las páginas Astro, el buscador del cliente, el mapa del sitio, el progreso local y la generación de PDFs.
- **Pipeline propio de generación de PDFs (`scripts/generate-pdfs.mjs`):** aprovechamiento de la importación nativa de TypeScript en **Node.js 22** junto con **PDFKit** para compilar los 7 materiales descargables en formato A4 imprimible (con casillas vectoriales, tabla apaisada en el cuaderno y enlaces clicables en las fuentes), evitando documentación duplicada o desactualizada.
- **Experiencia de aprendizaje sin backend:** persistencia reactiva en `localStorage` con sincronización entre pestañas y componentes mediante eventos personalizados (`CustomEvent` + `storage`), reinicio con confirmación inline (sin diálogos nativos del navegador) y aviso transparente de que los datos son locales.
- **Compatibilidad real con subrutas de GitHub Pages:** helper centralizado `withBase()` para enlaces, imágenes optimizadas, descargas, `robots.txt` y `sitemap-index.xml`, con detección automática de `SITE_URL` y `BASE_PATH` en CI/CD.
- **SEO técnico y GEO aplicado al propio curso:** metadatos únicos, URLs canónicas, Open Graph / Twitter Cards, `robots.txt` explícito para buscadores e indexadores de IA (`OAI-SearchBot`, `PerplexityBot`), `sitemap` XML automático y datos estructurados JSON-LD (`Course`, `LearningResource`, `BreadcrumbList`).
- **Accesibilidad y sistema de diseño:** modo claro/oscuro persistido antes del primer pintado (sin parpadeo), enlace *saltar al contenido*, navegación por teclado, atributos `aria-current="page"`, enlaces externos seguros (`rel="noopener noreferrer"`), estilos de impresión (`@media print`) y diseño *responsive* con barra lateral colapsable.

---

## Funcionalidades destacadas

- **Portada editorial y buscador instantáneo:** acceso directo a los 7 módulos, 3 casos reales de pymes españolas (clínica dental en Valencia, restaurante en Sevilla y gestoría en Bilbao), preguntas frecuentes y búsqueda de lecciones en vivo.
- **Navegación de academia profesional:** menú lateral con módulos desplegables, indicador de progreso global y por módulo, resaltado de lección activa, migas de pan y enlaces anterior/siguiente.
- **Mesa de trabajo interactiva (`/recursos/`):**
  - Checklist de auditoría GEO (18 comprobaciones) con exportación a Markdown.
  - Selector de plantilla de página citable (7 bloques × 3 sectores) con copia rápida.
  - Biblioteca de 9 prompts con sustitución de variables en vivo y botón de copia.
  - Plan guiado de 30 días (4 semanas · 20 sesiones) con seguimiento persistente.
  - Cuaderno de seguimiento GEO con alta/borrado de registros y exportación a CSV.
  - Centro de descargas en 6 categorías con los 7 PDFs reales y lista honesta de pendientes.
- **Trazabilidad documental (`/fuentes/`):** matriz de documentación oficial (Google Search Central, OpenAI, Perplexity, Bing Webmaster Tools, Schema.org y GA4) y gestión de riesgos/limitaciones.

---

## Programa formativo incluido

| Módulo | Título | Lecciones | Duración |
| :---: | :--- | :---: | :---: |
| **01** | [Diagnóstico GEO](https://ximosa.github.io/curso-practico-de-GEO/modulos/modulo-1/) | 4 | 46 min |
| **02** | [Acceso técnico](https://ximosa.github.io/curso-practico-de-GEO/modulos/modulo-2/) | 4 | 43 min |
| **03** | [Arquitectura web](https://ximosa.github.io/curso-practico-de-GEO/modulos/modulo-3/) | 4 | 49 min |
| **04** | [Datos estructurados](https://ximosa.github.io/curso-practico-de-GEO/modulos/modulo-4/) | 3 | 36 min |
| **05** | [Contenido citable](https://ximosa.github.io/curso-practico-de-GEO/modulos/modulo-5/) | 4 | 50 min |
| **06** | [Autoridad y reseñas](https://ximosa.github.io/curso-practico-de-GEO/modulos/modulo-6/) | 4 | 46 min |
| **07** | [Medición y mejora](https://ximosa.github.io/curso-practico-de-GEO/modulos/modulo-7/) | 4 | 45 min |

---

## Stack tecnológico

- **Framework:** [Astro 7](https://astro.build/) (`output: 'static'`, enrutamiento dinámico pre-renderizado con `getStaticPaths()`)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) con tokens semánticos CSS para tema claro/oscuro
- **Lenguaje:** TypeScript en modo estricto
- **Generación documental:** [PDFKit](https://pdfkit.org/) ejecutado sobre Node.js 22
- **SEO:** `@astrojs/sitemap`, endpoint estático `robots.txt.ts` y esquemas Schema.org JSON-LD
- **CI/CD y hosting:** GitHub Actions + GitHub Pages (acciones oficiales `upload-pages-artifact` y `deploy-pages`)

---

## Estructura del proyecto

```text
├── .github/workflows/deploy.yml       # Pipeline CI/CD para GitHub Pages
├── public/
│   ├── .nojekyll                      # Desactiva el procesado Jekyll para servir _astro/
│   └── descargas/                     # 7 PDFs A4 generados automáticamente
├── scripts/
│   └── generate-pdfs.mjs              # Generador PDF desde src/data/*.ts
├── src/
│   ├── assets/images/                 # Imágenes optimizadas durante el build
│   ├── components/
│   │   └── CourseSidebar.astro        # Navegación lateral, buscador y progreso
│   ├── data/
│   │   ├── course.ts                  # 7 módulos, 27 lecciones, casos y FAQs
│   │   ├── resources.ts               # Auditoría, plantilla citable, prompts y plan
│   │   ├── downloads.ts               # Catálogo de descargas PDF y pendientes
│   │   └── commercial.ts              # Fuentes oficiales verificadas y riesgos
│   ├── layouts/
│   │   └── BaseLayout.astro           # Cabecera, tema, SEO, Open Graph, JSON-LD y footer
│   ├── pages/
│   │   ├── index.astro                # Portada, buscador y acceso al temario
│   │   ├── recursos.astro             # Centro de descargas PDF y herramientas interactivas
│   │   ├── fuentes.astro              # Fuentes primarias y calendario de revisión
│   │   ├── 404.astro                  # Página 404 personalizada (noindex)
│   │   ├── robots.txt.ts              # robots.txt dinámico con URL de sitemap
│   │   └── modulos/
│   │       ├── [slug]/index.astro     # Vista de cada módulo
│   │       └── [slug]/[lesson].astro  # 27 páginas de lección con guion/vídeo
│   └── utils/url.ts                   # Helpers compatibles con base path y URLs canónicas
├── astro.config.mjs
└── package.json
```

---

## Instalación y uso local

### Requisitos
- **Node.js** `>= 22.23.4`
- **npm** `>= 10`

### Puesta en marcha
```bash
git clone https://github.com/ximosa/curso-practico-de-GEO.git
cd curso-practico-de-GEO
npm install
npm run dev
```

### Comandos disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el entorno de desarrollo en `http://localhost:3000`. |
| `npm run generate:pdfs` | Regenera los 7 documentos PDF en `public/descargas/` desde `src/data/`. |
| `npm run build` | Compila la versión estática para dominio raíz en `./dist/`. |
| `npm run build:gh-pages` | Compila con `SITE_URL=https://ximosa.github.io` y `BASE_PATH=/curso-practico-de-GEO`. |
| `npm run preview` | Sirve localmente la compilación de `./dist/` en el puerto 3000. |

---

## Despliegue automático en GitHub Pages

1. Haz push de los cambios a la rama `main`.
2. Ve a **Settings → Pages** en el repositorio.
3. En **Build and deployment → Source**, elige **GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` instala dependencias, compila con `SITE_URL` y `BASE_PATH` detectados automáticamente, valida la existencia de `index.html`, `404.html`, `robots.txt` y `sitemap-index.xml`, y publica el artefacto en Pages.

> Para usar un dominio personalizado, ajusta `SITE_URL` y `BASE_PATH: '/'` en el workflow y añade `public/CNAME`.

---

## Cómo ampliar el contenido

- **Nuevos módulos o lecciones:** edita `src/data/course.ts`. Astro regenera automáticamente las rutas estáticas, la navegación anterior/siguiente, el buscador, el sitemap y el cálculo de progreso.
- **Vídeos grabados:** añade el campo opcional `videoUrl` (por ejemplo, `https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO`) en cada lección de `src/data/course.ts`. Si no está definido, se muestra el formato escrito/guion sin espacios vacíos.
- **Materiales descargables:** modifica los datos en `src/data/resources.ts` o `src/data/commercial.ts` y ejecuta `npm run generate:pdfs` para actualizar los PDFs manteniendo coherencia total con la web.

---

## Limitaciones conocidas y transparencia

- **Progreso local:** el avance, los filtros y el cuaderno de seguimiento residen en `localStorage` del navegador. No se sincronizan entre dispositivos (pueden exportarse desde `/recursos/`).
- **Sin backend:** el proyecto no incluye cuentas de usuario, envíos de formularios a servidor ni analítica invasiva.
- **Vídeos pendientes:** actualmente están publicados los 27 guiones listos para grabar; los reproductores embebidos se activan conforme se incorpore `videoUrl`.
- **Enfoque realista:** el material es exclusivamente formativo y no promete posiciones, recomendaciones ni menciones garantizadas en asistentes de IA.

---

## Autoría y créditos

Desarrollado para **Webgae** — agencia de desarrollo web y soluciones digitales en España.  
- Web oficial: [https://webgae.com/](https://webgae.com/)  
- Servicios: [https://webgae.com/servicios](https://webgae.com/servicios)  
- Repositorio: [github.com/ximosa/curso-practico-de-GEO](https://github.com/ximosa/curso-practico-de-GEO)
