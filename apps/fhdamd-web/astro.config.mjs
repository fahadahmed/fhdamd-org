// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sentry from '@sentry/astro';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://fhdamd.dev',
  build: {
    inlineStylesheets: 'always',
  },

  integrations: [
    react(),
    mdx(),
    sentry({
      org: 'fhdamd',
      project: 'fhdamd-web',
      authToken: process.env.SENTRY_AUTH_TOKEN,
    }),
    sitemap(),
  ],

  vite: {
    // Threads' modules import their own CSS; let Vite process them instead of Node.
    resolve: { noExternal: ['@fhdamd/threads'] },
  },
});
