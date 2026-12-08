import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * WhatsApp and Telegram only show a link preview image from a full address,
 * so index.html writes __SITE_URL__ and the build fills in the site's own
 * address: on Vercel the project's production domain (it follows a rename or
 * a custom domain), else SITE_URL, else the current live address.
 */
const SITE_URL = (() => {
  const own = process.env.SITE_URL;
  if (own) return own.replace(/\/$/, '');
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'https://forever-starts-now-xi.vercel.app';
})();

function siteUrl(): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', SITE_URL),
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteUrl()],
  server: {
    port: 5240,
    strictPort: true,
    // raw source pictures (and half-finished browser downloads) are not part of the site
    watch: { ignored: ['**/chatgpt generated/**', '**/art/**', '**/*.crdownload', '**/*.tmp'] },
  },
});
