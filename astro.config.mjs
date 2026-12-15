import tailwindcss from '@tailwindcss/vite';
//import compress from '@playform/compress';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [
    icon(),
    // compress({
    //   // Настройки для HTML (используется html-minifier-terser)
    //   HTML: {
    //     'html-minifier-terser': {
    //       removeComments: true, // Удаление HTML-комментариев
    //       collapseWhitespace: true,
    //       minifyCSS: true,
    //       minifyJS: true,
    //     },
    //   },
    //   // Настройки для JavaScript (используется terser)
    //   JavaScript: {
    //     terser: {
    //       compress: {
    //         drop_console: true, // Опционально: удалить console.log
    //       },
    //       format: {
    //         comments: true, // Удаление JS-комментариев
    //       },
    //     },
    //   },
    //   // Настройки для CSS (по умолчанию используется lightningcss)
    //   CSS: {
    //     lightningcss: {
    //       minify: true,
    //     },
    //   },
    // }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      assets: 'assets',
      cssCodeSplit: false,
    },
  },
});
