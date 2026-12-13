import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Cada seção mora em src/sections/<nome>.html e entra no index.html pelo marcador <!-- @secao nome -->.
const pastaSecoes = fileURLToPath(new URL('./src/sections/', import.meta.url));

const secoes = () => ({
  name: 'secoes',
  transformIndexHtml: {
    order: 'pre',
    handler: html =>
      html.replace(/<!--\s*@secao\s+([\w-]+)\s*-->/g, (_, nome) => readFileSync(`${pastaSecoes}${nome}.html`, 'utf8')),
  },
  handleHotUpdate({ file, server }) {
    if (file.replace(/\\/g, '/').includes('/src/sections/') && file.endsWith('.html')) server.ws.send({ type: 'full-reload' });
  },
});

export default defineConfig({ plugins: [secoes()] });
