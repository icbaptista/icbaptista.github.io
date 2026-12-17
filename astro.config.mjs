// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from https://icbaptista.github.io/icb-portfolio/.
// If you rename the repo to icbaptista.github.io or add a custom domain,
// change `base` to '/' (and `site` to the custom domain).
export default defineConfig({
  site: 'https://icbaptista.github.io',
  base: '/icb-portfolio',
});
