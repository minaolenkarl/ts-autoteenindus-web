import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.tsauto.ee',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
