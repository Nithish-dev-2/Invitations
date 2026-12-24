import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import postcss from 'postcss';
import cascadeLayers from '@csstools/postcss-cascade-layers';

// Tailwind v4 wraps every rule in @layer. Browsers without cascade layers (iOS Safari < 15.4,
// older Android Chrome/WebViews, Samsung Internet < 18) drop those rules entirely and the page
// renders unstyled. Unwrap the layers after build so the CSS works on all browsers.
const legacyCascadeLayers = (): Plugin => ({
  name: 'legacy-cascade-layers',
  apply: 'build',
  enforce: 'post',
  async generateBundle(_, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.type === 'asset' && file.fileName.endsWith('.css')) {
        const result = await postcss([cascadeLayers()]).process(String(file.source), { from: undefined });
        file.source = result.css;
      }
    }
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), legacyCascadeLayers()],
  server: {
    port: 5174,
    host: true,
  },
});
