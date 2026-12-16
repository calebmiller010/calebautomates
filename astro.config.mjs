import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://calebautomates.com',
  integrations: [
    // applyBaseStyles:false — we own the reset/tokens in src/styles/global.css; don't let
    // the integration inject its own base sheet.
    tailwind({ applyBaseStyles: false }),
    mdx(),
  ],
  // Copy gate (2026-12-16): keep straight quotes in rendered Markdown; the lint rejects curly ones.
  markdown: { smartypants: false },
  // Contractor case study unpublished for now (2026-12-16, permission pending); keep the old URL working.
  // Remove this redirect if the case study comes back.
  redirects: { '/portfolio/contractor-website-lead-capture/': '/portfolio/' },
  // NOTE: @astrojs/sitemap 3.7.3 crashes this Astro 4.16 build (reduce-of-undefined in its
  // build:done hook), so we ship a static public/sitemap.xml instead. If pages are added,
  // update that file (or revisit the integration on an Astro upgrade).
});
