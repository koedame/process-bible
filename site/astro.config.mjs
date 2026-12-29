import { defineConfig } from 'astro/config';
import { styleWithin } from '../tools/lib/draw.js';
import { SITE_URL } from './src/lib/urls.js';

const FIGURE_STYLES = 'virtual:figures.css';

const figureStyles = {
  name: 'figure-styles',
  resolveId: (id) => (id === FIGURE_STYLES ? id : undefined),
  load: (id) => (id === FIGURE_STYLES ? styleWithin('.diagram > svg') : undefined),
};

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  compressHTML: true,
  devToolbar: { enabled: false },
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { plugins: [figureStyles], build: { assetsInlineLimit: 0 } },
});
