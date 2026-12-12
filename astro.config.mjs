import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: {
    // Keep CSS in external files so the CSP can avoid 'unsafe-inline' styles.
    inlineStylesheets: 'never',
  },
});
