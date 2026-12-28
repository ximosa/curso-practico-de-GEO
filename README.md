# Curso práctico de GEO para pymes — Webgae

Plataforma formativa estática, abierta y gratuita desarrollada por **Webgae.com** para ayudar a pymes y autónomos en España a mejorar la comprensión, exactitud y visibilidad de su empresa en buscadores y asistentes de inteligencia artificial (ChatGPT, Gemini, Perplexity y Google AI Overviews).

URL pública esperada en GitHub Pages: `https://ximosa.github.io/curso-practico-de-GEO/`

---

## Tecnologías utilizadas

- **Astro 7** (`output: 'static'` para generación 100 % estática)
- **Tailwind CSS v4** (`@tailwindcss/vite`, con soporte de modo claro y oscuro)
- **TypeScript** para el modelo de datos de módulos, lecciones, recursos y fuentes
- **@astrojs/sitemap** para la generación automática de `sitemap-index.xml`
- **localStorage** del navegador para guardar el progreso, el plan de 30 días, la auditoría y el Cuaderno GEO sin backend

## Requisitos

- **Node.js** `>= 22.23.4`
- **npm** `>= 10`

## Instalación local

```bash
git clone https://github.com/ximosa/curso-practico-de-GEO.git
cd curso-practico-de-GEO
npm install
```

## Comandos disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo en `http://0.0.0.0:3000`. |
| `npm run build` | Genera la compilación estática en `./dist/`. |
| `npm run build:gh-pages` | Compila con `SITE_URL=https://ximosa.github.io` y `BASE_PATH=/curso-practico-de-GEO`. |
| `npm run preview` | Sirve localmente la compilación de producción en el puerto 3000. |

## Estructura principal

```text
├── .github/workflows/deploy.yml   # Despliegue automático en GitHub Pages
├── public/
│   ├── .nojekyll                  # Evita que Jekyll ignore la carpeta _astro/
│   └── descargas/                 # Archivos descargables en PDF (generados con npm run generate:pdfs)
├── src/
│   ├── assets/images/             # Imágenes editoriales optimizadas en el build
│   ├── components/
│   │   └── CourseSidebar.astro    # Menú lateral, buscador y progreso global
│   ├── data/
│   │   ├── course.ts              # 7 módulos, 27 lecciones, casos y FAQs
│   │   ├── resources.ts           # Auditoría, plantilla citable, prompts y plan 30 días
│   │   ├── downloads.ts           # Catálogo de descargas por categoría y pendientes
│   │   └── commercial.ts          # Fuentes oficiales verificadas y riesgos
│   ├── layouts/
│   │   └── BaseLayout.astro       # SEO, Open Graph, JSON-LD, tema claro/oscuro y footer
│   ├── pages/
│   │   ├── index.astro            # Portada y buscador de lecciones
│   │   ├── recursos.astro         # Descargas y herramientas interactivas
│   │   ├── fuentes.astro          # Fuentes oficiales y mitigación de riesgos
│   │   ├── 404.astro              # Página de error personalizada
│   │   ├── robots.txt.ts          # Generación estática de robots.txt + Sitemap
│   │   └── modulos/
│   │       ├── [slug]/index.astro     # Página estática de cada módulo
│   │       └── [slug]/[lesson].astro  # Página estática de cada una de las 27 lecciones
│   └── utils/url.ts               # Helpers de rutas compatibles con base path
└── astro.config.mjs
```

## Configuración y despliegue automático en GitHub Pages

1. Sube estos archivos a la rama principal (`main`) del repositorio `ximosa/curso-practico-de-GEO`.
2. En GitHub, entra en **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Cada `push` a `main` ejecutará `.github/workflows/deploy.yml`, instalará dependencias, compilará el sitio con `SITE_URL` y `BASE_PATH` calculados automáticamente desde el repositorio, verificará `index.html`, `404.html`, `robots.txt` y `sitemap-index.xml`, y publicará `./dist`.

Si cambias el nombre del repositorio o conectas un dominio propio, el workflow detecta `github.repository_owner` y `github.event.repository.name` automáticamente. Para dominio propio, ajusta `SITE_URL` y `BASE_PATH: '/'` en el workflow y añade `public/CNAME`.

## Cómo ampliar el curso

### Añadir un nuevo módulo
1. Abre `src/data/course.ts`.
2. Añade un nuevo objeto al array `modules` respetando la interfaz `CourseModule` (`slug`, `number`, `shortTitle`, `title`, `objective`, `durationMin`, `deliverable`, `smeExample`, `tools`, `exercise`, `lessons`, `updateCadence`).
3. Opcionalmente, asigna sus prompts relacionados en `modulePromptIds` dentro del mismo archivo.
4. Astro generará automáticamente `/modulos/<slug>/`, el sidebar, el sitemap y los resultados del buscador en la siguiente compilación.

### Añadir una nueva lección
1. Dentro del módulo correspondiente en `src/data/course.ts`, añade un elemento al array `lessons` con un `id` único (por ejemplo `m8-l1`) y `number` (`8.1`).
2. Las rutas estáticas (`/modulos/<slug>/leccion-8-1/`), la navegación anterior/siguiente y el contador total de progreso se recalculan automáticamente.

### Incorporar vídeos grabados
En cada objeto de `lessons` dentro de `src/data/course.ts`, añade la propiedad opcional `videoUrl` usando una URL de inserción segura (por ejemplo `https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO`). Cuando `videoUrl` está presente, la página de la lección muestra el reproductor responsivo; mientras no exista, muestra el formato escrito y guion de grabación sin huecos rotos.

### Incorporar nuevos documentos descargables
1. Coloca el archivo real dentro de `public/descargas/` (por ejemplo `guia-ejemplo.pdf` o `plantilla.md`).
2. Añade la entrada correspondiente en `downloadableResources` dentro de `src/data/downloads.ts` indicando su `category`, `filePath` (`/descargas/guia-ejemplo.pdf`), `fileName` y `relatedModules`.
3. Todas las rutas utilizan `withBase(...)`, por lo que funcionarán correctamente tanto en local como bajo `/curso-practico-de-GEO/`.

## Limitaciones de la arquitectura estática

- **Progreso local:** las lecciones completadas, la auditoría, el plan de 30 días, el Cuaderno GEO y la preferencia de tema claro/oscuro se almacenan en `localStorage` del navegador. **No se sincronizan entre dispositivos** y se pierden si el usuario borra los datos del navegador (por eso el Cuaderno y la Auditoría incluyen exportación a CSV y Markdown).
- **Sin backend ni cuentas:** no hay inicio de sesión, envío de formularios a servidor ni base de datos.
- **Vídeos pendientes:** actualmente están publicados los 27 guiones completos; los vídeos embebidos se activan conforme se añadan sus URLs en `videoUrl`.
- **Materiales de carácter formativo:** el curso no garantiza posiciones, menciones ni resultados concretos en ChatGPT, Gemini, Perplexity o Google AI Overviews.

## Créditos

Desarrollado por **Webgae** — [https://webgae.com/](https://webgae.com/) · [Servicios de Webgae](https://webgae.com/servicios)
