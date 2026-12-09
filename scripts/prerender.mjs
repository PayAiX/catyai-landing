import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';
import puppeteer from 'puppeteer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const routes = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../src/data/prerenderRoutes.json'), 'utf-8')
);
const distDir = path.join(__dirname, '../dist');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const PORT = 4173;
let success = 0;
let skipped = 0;
let rendered = 0;

function startServer() {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      let filePath = path.join(distDir, req.url === '/' ? 'index.html' : req.url);

      // Fallback SPA = shell-ul ORIGINAL (indexHtml citit la pornire), nu
      // dist/index.html de pe disc: ruta '/' e prerandată prima și suprascrie
      // dist/index.html cu <html lang="en" data-rh="lang">; paginile randate
      // după ea moșteneau marcajul Helmet și pierdeau atributul lang
      // (/solutii/* ieșeau cu <html> gol) — 6 oct 2026.
      if (!fs.existsSync(filePath)) {
        filePath = null;
      } else if (fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
        if (!fs.existsSync(filePath)) {
          filePath = null;
        }
      }
      if (filePath === null || filePath === path.join(distDir, 'index.html')) {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(indexHtml);
        return;
      }

      const ext = path.extname(filePath);
      const mimeTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.webp': 'image/webp',
        '.svg': 'image/svg+xml',
        '.mp4': 'video/mp4',
        '.woff2': 'font/woff2',
      };

      try {
        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(content);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });

    server.listen(PORT, () => resolve(server));
  });
}

// Canonical per rută, aplicat o singură dată în pipeline (nu per pagină).
// Paginile care nu trimit `url` explicit către <SEO> moștenesc default-ul
// din SEO.jsx (homepage) — paginile prerandate serveau toate canonical către
// https://catyai.io. Rescriem pe baza route.path: eliminăm orice canonical
// existent și injectăm cel self-referencing al rutei.
// Rutele marcate `noindex` în prerenderRoutes.json primesc robots noindex, follow în HTML-ul static.
function applyRouteRobots(html, route) {
  if (!route.noindex) return html;
  const stripped = html.replace(/<meta name="robots"[^>]*>/gi, '');
  return stripped.replace('</head>', '    <meta name="robots" content="noindex, follow">\n  </head>');
}

const withSlash = (p) => (p.endsWith('/') ? p : `${p}/`);

// Plasă de siguranță pentru linkurile interne rămase fără slash final în conținutul vechi
// (articole, pagini legale): în HTML-ul livrat, href="/ruta" devine href="/ruta/" doar pentru rutele prerandate.
const ROUTE_SET = new Set(routes.map((r) => r.path));
function slashInternalLinks(html) {
  return html.replace(/href="(\/[^"#?]*)(#[^"]*)?"/g, (m, p, hash = '') =>
    (p !== '/' && !p.endsWith('/') && ROUTE_SET.has(p) ? `href="${p}/${hash}"` : m));
}

function applyRouteCanonical(html, routePath) {
  const canonicalUrl = `https://catyai.io${withSlash(routePath)}`;
  const stripped = html.replace(/<link rel="canonical"[^>]*>/gi, '');
  return stripped.replace(
    '</head>',
    `    <link rel="canonical" href="${canonicalUrl}">\n  </head>`
  );
}

// Analytics (gtag G-D7TM554RRZ + AW-18223286697, Meta Pixel) se încarcă din index.html la
// evenimentul load. Rulat în Puppeteer, scriptul injecta <script src=...> (inclusiv pixelul
// doubleclick cu url=localhost:4173 și config Meta cu domain=localhost), care ajungeau în HTML-ul
// static → la vizitatorul real tagurile se încărcau de două ori. Blocăm cererile în pre-render și
// scoatem orice <script src> spre aceste domenii din HTML; bootstrap-ul inline din index.html rămâne.
const TRACKING_HOSTS = [
  'googletagmanager.com',
  'google-analytics.com',
  'googleadservices.com',
  'doubleclick.net',
  'connect.facebook.net',
  'facebook.com/tr',
];

function stripInjectedTrackingScripts(html) {
  return html.replace(/<script\b[^>]*\bsrc="([^"]*)"[^>]*>\s*<\/script>/g, (tag, src) =>
    TRACKING_HOSTS.some((host) => src.includes(host)) ? '' : tag
  );
}

async function prerenderWithPuppeteer(route, browser) {
  const page = await browser.newPage();

  try {
    // P0 FIX: block widget scripts from executing inside Puppeteer.

    // Otherwise widget.js runs during pre-render, creates DOM, and that DOM gets

    // serialized into the static HTML — at runtime widget.js runs again = 2 widgets.

    // Solution: abort widget script network requests so they never execute in pre-render.

    // Widget still loads normally in real browsers.

    await page.setRequestInterception(true);

    page.on('request', (req) => {

      const url = req.url();

      if (

        url.includes('/cdn/widget.js') ||

        url.includes('/cdn/loader.js') ||
        url.includes('cdn.catyai.io/loader.js') ||
        url.includes('cdn.catyai.io/trust-gateway.js') ||

        url.includes('/cdn/commerce.js') ||

        url.includes('/cdn/leads.js') ||

        url.includes('api.catyai.io/widget.js') ||

        TRACKING_HOSTS.some((host) => url.includes(host))

      ) {

        return req.abort();

      }

      req.continue();

    });

    // Randăm pe forma cu slash final (cea servită cu 200 în producție), ca HTML-ul
    // prerandat să fie identic cu ce calculează clientul la hidratare.
    await page.goto(`http://localhost:${PORT}${withSlash(route.path)}`, {
      waitUntil: 'networkidle0',
      timeout: 30000,
    });

    await page.waitForSelector('main, article, .zta-research, [data-page-ready]', { timeout: 10000 }).catch(() => {});
    await new Promise(r => setTimeout(r, 500));

    // Bannerul de cookie-uri l-a afișat scriptul din index.html (Puppeteer n-are cookie);
    // în HTML-ul static rămâne ascuns — la vizitator îl decide din nou scriptul, după cookie.
    await page.evaluate(() => {
      const banner = document.getElementById('caty-consent-banner');
      if (banner) banner.style.display = 'none';
    });

    // Hidratare (main.jsx): paginile standalone au structura #root > div.min-h-screen > [ScrollToHash = null]
    // + <Suspense>. React recunoaște o graniță Suspense deja randată după comentariile <!--$--> … <!--/$-->;
    // fără ele, hydrateRoot ar arunca HTML-ul prerandat. Le punem doar pe structura cunoscută; restul
    // paginilor rămân fără marcaj și se randează pe client, ca înainte.
    // `hydrate: false` = pagini care își aleg limba la încărcare (textul diferă de cel prerandat): rămân pe randarea client.
    if (route.hydrate !== false) await page.evaluate(() => {
      const root = document.getElementById('root');
      const shell = root && root.children.length === 1 ? root.firstElementChild : null;
      if (!shell || shell.tagName !== 'DIV' || shell.className !== 'min-h-screen' || !shell.querySelector('main')) return;
      shell.insertBefore(document.createComment('$'), shell.firstChild);
      shell.appendChild(document.createComment('/$'));
      // Ca la randarea pe server: între două noduri de text vecine React pune un separator <!-- -->;
      // la serializare textele s-ar lipi într-un singur nod și hidratarea n-ar mai corespunde.
      const walker = document.createTreeWalker(shell, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) texts.push(walker.currentNode);
      for (const t of texts) {
        if (t.nextSibling && t.nextSibling.nodeType === Node.TEXT_NODE) t.parentNode.insertBefore(document.createComment(' '), t.nextSibling);
      }
    });

    let html = await page.content();

    html = html.replace(
      /<script[^>]*>window\.__REACT_DEVTOOLS[^<]*<\/script>/g,
      ''
    );

    html = html.replace(
      /<link rel="canonical" href="https:\/\/catyai\.io"[^>]*>(?=[\s\S]*<link rel="canonical"[^>]*data-rh="true")/g,
      ''
    );

    html = html.replace(
      /<meta name="description" content="[^"]*"[^>]*>(?=[\s\S]*<meta name="description"[^>]*data-rh="true")/g,
      ''
    );

    html = html.replace(
      /<title>[^<]*<\/title>(?=[\s\S]*<title data-rh="true">)/g,
      ''
    );

    html = html.replace(
      /<meta property="og:image" content="[^"]*"[^>]*>(?=[\s\S]*<meta property="og:image"[^>]*data-rh="true")/g,
      ''
    );

    html = slashInternalLinks(applyRouteRobots(applyRouteCanonical(html, route.path), route));
    html = stripInjectedTrackingScripts(html);

    const segments = route.path.split('/').filter(Boolean);
    const dir = path.join(distDir, ...segments);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);

    return true;
  } catch (err) {
    console.error(`  ✗ ${route.path}: ${err.message}`);
    return false;
  } finally {
    await page.close();
  }
}

function prerenderMetaOnly(route) {
  // Fallback când Puppeteer nu poate randa ruta: shell-ul nu are <title>/description proprii,
  // așa că le inserăm (cu escape), nu doar le înlocuim.
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  let html = indexHtml.replace(/<title>[^<]*<\/title>/i, '').replace(/<meta (name="description"|property="og:(title|description)")[^>]*>/gi, '');
  const tags = [
    route.title && `<title>${esc(route.title)}</title>`,
    route.title && `<meta property="og:title" content="${esc(route.title)}">`,
    route.description && `<meta name="description" content="${esc(route.description)}">`,
    route.description && `<meta property="og:description" content="${esc(route.description)}">`,
  ].filter(Boolean).join('\n    ');
  if (tags) html = html.replace('</head>', `    ${tags}\n  </head>`);

  html = slashInternalLinks(applyRouteRobots(applyRouteCanonical(html, route.path), route));

  const segments = route.path.split('/').filter(Boolean);
  const dir = path.join(distDir, ...segments);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

async function main() {
  const criticalRoutes = routes.filter(r => r.title && r.description);
  const metaOnlyRoutes = routes.filter(r => !r.title || !r.description);

  if (criticalRoutes.length > 0) {
    console.log(`Starting Puppeteer pre-render for ${criticalRoutes.length} critical routes...`);

    const server = await startServer();
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    for (const route of criticalRoutes) {
      const ok = await prerenderWithPuppeteer(route, browser);
      if (ok) {
        console.log(`✓ ${route.path} (rendered)`);
        rendered++;
        success++;
      } else {
        prerenderMetaOnly(route);
        console.log(`✓ ${route.path} (meta-only fallback)`);
        success++;
      }
    }

    await browser.close();
    server.close();
  }

  for (const route of metaOnlyRoutes) {
    prerenderMetaOnly(route);
    console.log(`✓ ${route.path}`);
    success++;
  }

  skipped = 0;

  console.log(`\nPre-render done: ${success} routes generated (${rendered} fully rendered), ${skipped} skipped.`);
}

main().catch(console.error);
