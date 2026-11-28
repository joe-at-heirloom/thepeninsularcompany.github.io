import {defineConfig} from 'astro/config';

// A static site: every page is built to dist/ ahead of time and served by Cloudflare as files.
// No adapter, because nothing runs on the server.
export default defineConfig({
  site: 'https://thepeninsularcompany.com',
  // Every page lives at a folder address with a trailing slash (/detroit/), as it did on GitHub Pages.
  trailingSlash: 'always',
  build: {format: 'directory'},
  // Keep the HTML as written. The pages are small, and the output stays readable and diffable.
  compressHTML: false,
  devToolbar: {enabled: false}
});
