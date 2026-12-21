import { defineConfig } from 'astro/config';

/** SITE_BASE=/mix/ serves the deeper pages under the preview subpath. */
export function siteBase(raw = process.env.SITE_BASE) {
  const value = (raw ?? '/').trim();
  if (!value || value === '/') return '/';
  const withLead = value.startsWith('/') ? value : `/${value}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

export default defineConfig({
  site: 'https://kardashev.now',
  base: siteBase(),
  output: 'static',
  build: {
    format: 'directory',
  },
});
