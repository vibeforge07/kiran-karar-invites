import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5240,
    strictPort: true,
    // raw source pictures (and half-finished browser downloads) are not part of the site
    watch: { ignored: ['**/chatgpt generated/**', '**/art/**', '**/*.crdownload', '**/*.tmp'] },
  },
});
