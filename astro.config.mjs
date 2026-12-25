// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ascle.dev',
  output: 'static',
  build: {
    assets: '_astro',
  },
});
