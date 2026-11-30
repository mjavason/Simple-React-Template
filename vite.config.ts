import tailwindcss from '@tailwindcss/vite';
import viteReact from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { URL, fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';

function appHtmlFallback(): Plugin {
  const rewrite = (
    req: { url?: string; headers: { accept?: string } },
    next: () => void,
  ) => {
    const [pathname, search = ''] = (req.url ?? '/').split('?');

    if (
      req.headers.accept?.includes('text/html') &&
      (pathname === '/app' || pathname.startsWith('/app/'))
    ) {
      req.url = `/app.html${search ? `?${search}` : ''}`;
    }

    next();
  };

  return {
    name: 'app-html-fallback',

    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewrite(req, next);
      });
    },

    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewrite(req, next);
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  appType: 'mpa',

  plugins: [viteReact(), tailwindcss(), appHtmlFallback()],

  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        app: resolve(process.cwd(), 'app.html'),
        about: resolve(process.cwd(), 'about.html'),
      },
    },
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    allowedHosts: ['janie-ethnographic-unlibellously.ngrok-free.dev'],
  },
});
