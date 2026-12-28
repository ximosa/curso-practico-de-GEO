// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL || 'https://ximosa.github.io';
const rawBase =
  process.env.BASE_PATH ??
  (process.env.GITHUB_ACTIONS === 'true' ? '/curso-practico-de-GEO' : '/');

// Ensure leading slash and no trailing slash unless root
const base =
  rawBase === '/' || rawBase === ''
    ? '/'
    : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

// https://astro.build/config
export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
        },
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});