import { copyFile, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = 'dist';
await copyFile(join(dist, 'en', '404', 'index.html'), join(dist, 'en', '404.html'));

const canonicalUrls = [];
for (const page of (await readdir(dist, { recursive: true })).sort()) {
  if (!page.endsWith('.html')) continue;
  const html = await readFile(join(dist, page), 'utf8');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
  if (canonical) canonicalUrls.push(canonical);
}

const home = canonicalUrls.find((url) => new URL(url).pathname === '/');
if (!home) throw new Error('Missing canonical URL for the home page.');

// Astro already HTML-escapes the canonical attribute. Its generated URLs also work as XML text.
const urls = canonicalUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n');
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', home).href}\n`);
