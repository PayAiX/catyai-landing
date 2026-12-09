#!/usr/bin/env node
/**
 * Generate public/sitemap.xml from src/data/prerenderRoutes.json.
 *
 * prerenderRoutes.json is the single source of truth for every route the site
 * serves (it already drives prerender.mjs). Previously sitemap.xml was a
 * hand-maintained file generated once by sync-blog-articles.mjs (which only
 * lists blog posts + a short hardcoded static-page list) and never updated
 * again — it went stale (lastmod stuck at old dates) and missed every page
 * added since (e.g. /mcp, /agentic-marketplace, /geo-gateway, /trust-center).
 *
 * Runs before `vite build` so the regenerated file is in public/ when vite
 * copies it into dist/.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const routes = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../src/data/prerenderRoutes.json'), 'utf-8')
);

const SITE = 'https://catyai.io';
const today = new Date().toISOString().split('T')[0];
const outPath = path.join(__dirname, '../public/sitemap.xml');

// lastmod nu se rescrie pentru paginile nemodificate: (1) `lastmod` explicit din prerenderRoutes.json,
// (2) altfel valoarea existentă în sitemap-ul curent, (3) altfel data de azi (pagină nouă).
const previous = new Map();
if (fs.existsSync(outPath)) {
  const xml = fs.readFileSync(outPath, 'utf-8');
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>/g)) previous.set(m[1], m[2]);
}
// URL-urile publice au slash final (S3 servește /ruta/ cu 200; /ruta primește 302).
const abs = (p) => `${SITE}${p.endsWith('/') ? p : `${p}/`}`;
const lastmodFor = (route) => route.lastmod || previous.get(abs(route.path)) || previous.get(`${SITE}${route.path}`) || today;

function priorityFor(routePath) {
  if (routePath === '/') return { priority: '1.0', changefreq: 'weekly' };
  if (routePath === '/blog') return { priority: '0.9', changefreq: 'daily' };
  if (routePath.startsWith('/blog/')) return { priority: '0.8', changefreq: 'monthly' };
  return { priority: '0.6', changefreq: 'monthly' };
}

// Perechi EN/RO: /ro/<slug> este versiunea RO a lui /<slug>. Ambele URL-uri
// primesc xhtml:link hreflang (en, ro, x-default=en) ca să nu fie tratate
// drept duplicate.
const routePaths = new Set(routes.map((r) => r.path));
// Site-ul comercial (9 dec 2026): româna e baza pe /<slug>, engleza pe /en/<slug>; x-default = ro.
function commercialAlternates(routePath) {
  const isEn = routePath === '/en' || routePath.startsWith('/en/');
  const roPath = isEn ? routePath.slice(3) || '/' : routePath;
  const enPath = roPath === '/' ? '/en' : `/en${roPath}`;
  if (!routePaths.has(enPath) || !routePaths.has(roPath)) return null;
  return [
    `    <xhtml:link rel="alternate" hreflang="ro" href="${abs(roPath)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${abs(enPath)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(roPath)}"/>`,
  ].join('\n') + '\n';
}
function alternatesFor(routePath) {
  const commercial = commercialAlternates(routePath);
  if (commercial) return commercial;
  const isRo = routePath.startsWith('/ro/');
  const enPath = isRo ? routePath.slice(3) : routePath;
  const roPath = isRo ? routePath : `/ro${routePath}`;
  if (!routePaths.has(enPath) || !routePaths.has(roPath)) return '';
  return [
    `    <xhtml:link rel="alternate" hreflang="en" href="${abs(enPath)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="ro" href="${abs(roPath)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(enPath)}"/>`,
  ].join('\n') + '\n';
}

// Rutele marcate `noindex` (conținut fără legătură cu produsul sau duplicat) rămân publicate, dar nu intră în sitemap.
const indexable = routes.filter((route) => !route.noindex);

const urls = indexable.map((route) => {
  const { priority, changefreq } = priorityFor(route.path);
  return `  <url>
    <loc>${abs(route.path)}</loc>
${alternatesFor(route.path)}    <lastmod>${lastmodFor(route)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

fs.writeFileSync(outPath, sitemap, 'utf-8');

// Lista căilor prerandate, folosită de client ca să pună slash final doar pe linkurile spre pagini reale.
fs.writeFileSync(
  path.join(__dirname, '../src/data/routePaths.json'),
  `${JSON.stringify(routes.map((r) => r.path).sort())}\n`,
  'utf-8'
);
console.log(`✓ public/sitemap.xml generated (${indexable.length} URLs, ${routes.length - indexable.length} noindex excluse; lastmod păstrat pentru paginile nemodificate)`);
