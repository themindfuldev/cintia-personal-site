import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import UnoCSS from 'unocss/astro';
import { labelHeadings } from './src/plugins/labelHeadings';
import { targetBlank } from './src/plugins/targetBlank';

export default defineConfig({
  // used to generate images
  site: 'https://cintiaromero.com/',
  trailingSlash: 'ignore',
  // keep spaces between words and links that sit on separate lines
  compressHTML: true,
  integrations: [sitemap(), UnoCSS({ injectReset: true })],
  vite: {
    optimizeDeps: {
      exclude: ['@resvg/resvg-js'],
    },
  },
  markdown: {
    processor: unified({
      rehypePlugins: [
        [targetBlank, { domain: 'cintiaromero.com' }],
        labelHeadings,
      ],
    }),
  },
});
