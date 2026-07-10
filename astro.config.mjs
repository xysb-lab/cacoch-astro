import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://cacoch.superportia.dev',
  output: 'static',
  build: { inlineStylesheets: 'always' },
});
