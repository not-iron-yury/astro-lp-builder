import tailwindcss from '@tailwindcss/vite';
// @ts-check
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: false,
    },
  },
});
