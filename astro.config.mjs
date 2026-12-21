import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { negocio, preenchido } from './src/data/negocio.js';

// No GitHub Pages o endereço vem do workflow (SITE e BASE). Localmente o site fica na raiz.
const site = process.env.SITE || (preenchido(negocio.dominio) ? negocio.dominio : undefined);
const base = (process.env.BASE || '').replace(/\/$/, '');

// Acrescenta a subpasta aos links e imagens escritos como "/...".
const subpasta = {
  name: 'subpasta',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (!base) return;
      const raiz = fileURLToPath(dir);
      for (const arquivo of readdirSync(raiz, { recursive: true }).filter((f) => f.endsWith('.html'))) {
        const caminho = join(raiz, arquivo);
        const html = readFileSync(caminho, 'utf8').replace(/(href|src)="(\/(?!\/)[^"]*)"/g, (tudo, atributo, url) =>
          url.startsWith(`${base}/`) ? tudo : `${atributo}="${base}${url}"`);
        writeFileSync(caminho, html);
      }
    },
  },
};

export default defineConfig({ site, base: base || '/', integrations: [subpasta] });
