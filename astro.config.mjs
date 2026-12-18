import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  integrations: [react()],
  redirects: { '/pengadaan': '/produk' },
  build: { format: 'directory' },
  vite: {
    server: { allowedHosts: ['terminal.local'] },
  },
});
