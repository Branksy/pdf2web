import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://branksy.github.io',
  base: '/pdf2web',
  integrations: [react(), mdx()],
});
