import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';
import { shikiClasses } from './src/lib/shiki-classes.mjs';

export default defineConfig({
  site: 'https://keremdurak.dev',
  output: 'static',
  integrations: [mdx()],
  redirects: {
    '/': '/tr/',
  },
  build: {
    // Keep CSS in external files so the CSP can avoid inline <style> blocks.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Same for scripts: never inline small ones, so the CSP can stay at script-src 'self'.
      assetsInlineLimit: 0,
    },
  },
  markdown: {
    shikiConfig: {
      theme: 'css-variables',
      transformers: [shikiClasses],
    },
  },
});
