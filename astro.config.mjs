import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.barpapas.es',
  trailingSlash: 'ignore',
  // Mantiene vivas las URLs antiguas que no tienen equivalente directo.
  redirects: {
    '/aviso-legal': '/info/legal/tipo/legal/lang/es',
    '/info/legal/tipo/legal': '/info/legal/tipo/legal/lang/es',
    '/info/legal/tipo/privacidad': '/info/legal/tipo/privacidad/lang/es',
    '/info/legal/tipo/cookies': '/info/legal/tipo/cookies/lang/es',
  },
});
