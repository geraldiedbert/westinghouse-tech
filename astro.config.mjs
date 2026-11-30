import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo at https://geraldiedbert.github.io/westinghouse-tech/
export default defineConfig({
  site: 'https://geraldiedbert.github.io',
  base: '/westinghouse-tech',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
