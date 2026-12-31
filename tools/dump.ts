// Renders every research page with the mix preview's parser and distiller (research wording scrubbed).
import fs from 'node:fs';
import { loadSite } from './mixlib/wiki.ts';
import { distill } from './mixlib/distill.ts';
const out = process.env.KB_DUMP;
if (!out) throw new Error('Set KB_DUMP. scripts/import_research.py does this.');
const site = loadSite();
fs.mkdirSync(out, { recursive: true });
for (const d of site.docs) {
  if (!d.slug || d.rel.startsWith('wiki/log/')) continue;
  const name = d.slug.replace(/\//g, '__');
  fs.writeFileSync(out + '/' + name + '.html', distill(d.html, { base: '/kb/', slug: d.slug }));
  fs.writeFileSync(out + '/' + name + '.json', JSON.stringify({ slug: d.slug, rel: d.rel, title: d.title, updated: d.updated, sources: d.sources }));
}
