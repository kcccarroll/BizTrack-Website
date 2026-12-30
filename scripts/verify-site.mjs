// Checks the built site: links, anchors, titles, descriptions, headings, JSON-LD and social tags. Run after `npm run build`.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const files = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('support-chat')) /* Shown only inside the CRM, never on its own. */;
const html = new Map(files.map((f) => [f, readFileSync(join(root, f), 'utf8')]));
const problems = [];
const titles = new Map(), descs = new Map();
const text = (s, re) => s.match(re)?.[1]?.trim();

for (const [file, src] of html) {
  const bad = (m) => problems.push(`${file}: ${m}`);
  // A moved page is only a pointer: check where it leads, not its content.
  const to = text(src, /http-equiv="refresh" content="0;url=([^"]*)"/);
  if (to) { if (!html.has(to.replace((process.env.BASE_PATH || '').replace(/\/$/, ''), '').replace(/^\//, '') + 'index.html')) bad(`redirects to a missing page ${to}`); continue; }
  const title = text(src, /<title>([^<]*)<\/title>/), desc = text(src, /<meta name="description" content="([^"]*)"/);
  if (!title) bad('no title'); else if (titles.has(title)) bad(`title repeated from ${titles.get(title)}`); else titles.set(title, file);
  if (!desc) bad('no description'); else if (descs.has(desc)) bad(`description repeated from ${descs.get(desc)}`); else descs.set(desc, file);
  if (desc && desc.length > 170) bad(`description is ${desc.length} characters`);
  if ((src.match(/<h1[\s>]/g) || []).length !== 1) bad('needs exactly one h1');
  let last = 0;
  for (const [, l] of src.matchAll(/<h([1-6])[\s>]/g)) { if (+l > last + 1) bad(`heading jumps from h${last} to h${l}`); last = +l; }
  for (const t of ['rel="canonical"', 'og:image"', 'og:title"', 'lang="en"', 'name="viewport"']) if (!src.includes(t)) bad(`missing ${t}`);
  try { JSON.parse(text(src, /<script type="application\/ld\+json">(.*?)<\/script>/s)); } catch { bad('invalid JSON-LD'); }
  const ids = [...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) bad(`duplicate id ${id}`);

  for (const [, href] of src.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|\/\/|mailto:|tel:|data:)/.test(href)) continue;
    const [full, hash] = href.split('#');
    const path = full.split('?')[0];
    if (!path) { if (!ids.includes(hash)) bad(`missing anchor #${hash}`); continue; }
    if (!path.startsWith(base + '/')) { bad(`link ignores base path: ${href}`); continue; }
    const rel = path.slice(base.length + 1);
    const target = path.endsWith('/') ? rel + 'index.html' : rel;
    if (!existsSync(join(root, target))) bad(`broken link ${href}`);
    else if (hash && !html.get(target)?.includes(`id="${hash}"`)) bad(`missing anchor ${href}`);
  }
}
// On Azure "always" also adds a slash to scripts, fonts and images, which breaks every form.
if (JSON.parse(readFileSync(join(root, 'staticwebapp.config.json'), 'utf8')).trailingSlash === 'always') problems.push('staticwebapp.config.json: trailingSlash must not be "always"');
// Azure refuses the whole publish if an address is listed twice, and it ignores the last slash.
const routes = (JSON.parse(readFileSync(join(root, 'staticwebapp.config.json'), 'utf8')).routes ?? []).map((r) => r.route.replace(/\/$/, ''));
if (new Set(routes).size !== routes.length) problems.push('staticwebapp.config.json: a route is listed twice');
console.log(`${files.length} pages checked, ${problems.length} problem(s).`);
problems.forEach((p) => console.log(' -', p));
process.exit(problems.length ? 1 : 0);
