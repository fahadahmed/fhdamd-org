// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://jamaal.app',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [react()],
  vite: {
    // Threads' modules import their own CSS; let Vite process them instead of Node.
    resolve: { noExternal: ['@fhdamd/threads'] },
  },
});
