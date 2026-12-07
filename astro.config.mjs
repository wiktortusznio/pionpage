// @ts-check
import { defineConfig } from 'astro/config';

// SITE i BASE_PATH ustawia workflow GitHub Pages (.github/workflows/deploy.yml).
// Lokalnie strona działa pod "/".
const site = process.env.SITE || 'https://wiktortusznio.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { assets: 'assets' },
});
