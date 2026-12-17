// @ts-check
import { defineConfig } from 'astro/config';

// Served from https://icbaptista.github.io (repo icbaptista/icbaptista.github.io).
// With a custom domain later: change `site`, keep `base` as '/'.
export default defineConfig({
  site: 'https://icbaptista.github.io',
  base: '/',
  // Keep CSS in files (never inline) so the Content-Security-Policy can forbid inline styles.
  build: { inlineStylesheets: 'never' },
});
