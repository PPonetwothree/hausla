// @ts-check
import { defineConfig } from 'astro/config';
import rehypeBaseLinks from './src/lib/rehype-base-links.mjs';

// Default: GitHub Pages under /hausla/. Netlify serves from the root, so
// netlify.toml sets SITE_BASE="/" and SITE_URL. With a custom domain, set both there.
const base = process.env.SITE_BASE ?? '/hausla';
const site = process.env.SITE_URL ?? 'https://pponetwothree.github.io';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  // Astro's HTML compression drops the space before inline tags that start a new
  // line ("our<a>"). Keep whitespace; pages are small and gzip handles the rest.
  compressHTML: false,
  markdown: {
    rehypePlugins: [[rehypeBaseLinks, { base }]],
  },
  i18n: {
    // English first; Hindi is next (Phase 5). Further languages are added here.
    locales: ['en', 'hi'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
