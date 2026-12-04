import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const latin = (pkg, file) =>
  `./node_modules/@fontsource/${pkg}/files/${file}`;

export default defineConfig({
  site: 'https://yourstayinn.com',
  output: 'static',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/thank-you/') && !page.includes('/404'),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-display',
      fallbacks: ['sans-serif'],
      weights: [600, 700],
      styles: ['normal'],
      display: 'swap',
      options: {
        variants: [
          {
            weight: 600,
            style: 'normal',
            src: [latin('plus-jakarta-sans', 'plus-jakarta-sans-latin-600-normal.woff2')],
          },
          {
            weight: 700,
            style: 'normal',
            src: [latin('plus-jakarta-sans', 'plus-jakarta-sans-latin-700-normal.woff2')],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-body',
      fallbacks: ['sans-serif'],
      weights: [400, 600],
      styles: ['normal'],
      display: 'swap',
      options: {
        variants: [
          {
            weight: 400,
            style: 'normal',
            src: [latin('inter', 'inter-latin-400-normal.woff2')],
          },
          {
            weight: 600,
            style: 'normal',
            src: [latin('inter', 'inter-latin-600-normal.woff2')],
          },
        ],
      },
    },
  ],
});
