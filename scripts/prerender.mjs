// scripts/prerender.mjs
import puppeteer from 'puppeteer';
import { createServer } from 'http';
import { readFile, writeFile, mkdir } from 'fs/promises';
import { join, dirname, extname } from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';
import { RAW_PROJECTS } from '../src/utils/projectdata.js';
import { slugify } from '../src/utils/slugify.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '../dist');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const staticRoutes = ['/', '/projects', '/get-a-quote'];
const dynamicRoutes = RAW_PROJECTS.map(
  (p) => `/projects/${slugify(p.title)}`
);
// Any path no route matches renders the NotFound page. It's saved as
// dist/404.html, which Vercel serves (with a real 404 status) for unknown URLs.
const NOT_FOUND_ROUTE = '/404';
const allRoutes = [...staticRoutes, ...dynamicRoutes, NOT_FOUND_ROUTE];

const outPathFor = (route) =>
  route === '/'
    ? join(DIST, 'index.html')
    : route === NOT_FOUND_ROUTE
      ? join(DIST, '404.html')
      : join(DIST, route, 'index.html');

// Map route → expected title
const expectedTitle = new Map();
expectedTitle.set(
  '/',
  'Software Engineering, AI & Cloud Solutions | Kayvion Labs'
);
expectedTitle.set(
  '/projects',
  'Our Projects — Software Engineering & AI Case Studies | Kayvion Labs'
);
expectedTitle.set(
  '/get-a-quote',
  'Get a Quote — Software Development Pricing | Kayvion Labs'
);
expectedTitle.set(NOT_FOUND_ROUTE, 'Page not found | Kayvion Labs');
RAW_PROJECTS.forEach((p) => {
  const slug = slugify(p.title);
  expectedTitle.set(
    `/projects/${slug}`,
    `${p.title} — Kayvion Labs Case Study | Kayvion Labs`
  );
});

// MIME types
const MIME_TYPES = {
  '.html': 'text/html',
  '.js':   'application/javascript',
  '.mjs':  'application/javascript',
  '.css':  'text/css',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
};

async function startServer(port = 3456, cleanIndex) {
  const server = createServer(async (req, res) => {
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = join(DIST, filePath);

    // Try exact file first
    try {
      if (!existsSync(filePath)) throw new Error('not found');
      const stat = await readFile(filePath);
      const ext = extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(stat);
      return;
    } catch {}

    // Try directory or .html
    if (!extname(filePath)) {
      const asHtml = filePath + '.html';
      const asDir = join(filePath, 'index.html');
      try {
        if (existsSync(asHtml)) {
          const content = await readFile(asHtml);
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(content);
          return;
        } else if (existsSync(asDir)) {
          const content = await readFile(asDir);
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(content);
          return;
        }
      } catch {}
    }

    // SPA fallback for routes (no extension, or .html).
    // Use the clean build shell, NOT dist/index.html (which prerender overwrites
    // with the home page's fully-rendered HTML — leaking its <title>/<meta> into
    // every other prerendered route).
    if (!extname(filePath) || extname(filePath) === '.html') {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(cleanIndex);
      return;
    }

    res.writeHead(404);
    res.end();
  });

  return new Promise((resolve) => {
    server.listen(port, () =>
      resolve({ server, url: `http://localhost:${port}` })
    );
  });
}

async function prerender() {
  // Capture the clean SPA shell BEFORE the loop overwrites dist/index.html with
  // the fully-rendered home page. Used as the fallback so every route is rendered
  // from the same pristine shell (no leaked home <title>/<meta> tags).
  const cleanIndex = await readFile(join(DIST, 'index.html'), 'utf-8');
  const { server, url } = await startServer(3456, cleanIndex);

  // 👇 Vercel‑safe launch: no sandbox, no setuid
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  page.setDefaultNavigationTimeout(60000);

  // Block third-party trackers during prerender: keeps them out of the saved
  // HTML (smaller files, no localhost-pixel junk) and avoids fake analytics hits.
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    if (/connect\.facebook\.net|www\.facebook\.com\/tr|google-analytics\.com|googletagmanager\.com/.test(req.url())) {
      req.abort();
    } else {
      req.continue();
    }
  });

  for (const route of allRoutes) {
    console.log(`\nPrerendering: ${route}`);

    try {
      await page.goto(`${url}${route}`, {
        waitUntil: 'networkidle0',
        timeout: 60000,
      });

      console.log('Waiting for navigation element...');
      await page.waitForSelector('nav', { timeout: 30000 });
      console.log('Navigation element found.');

      // Extra settle time for lazy components
      await delay(2000);

      const targetTitle = expectedTitle.get(route);
      if (targetTitle) {
        console.log(`Waiting for title: "${targetTitle}"`);
        try {
          await page.waitForFunction(
            (title) => document.title === title,
            { timeout: 15000 },
            targetTitle
          );
          console.log('Title matched!');
        } catch {
          console.warn('Timeout waiting for title – capturing as-is.');
          await delay(3000);
        }
      }

      const html = await page.content();

      // Dedupe SEO tags. react-helmet-async prepends <title> but APPENDS <meta>
      // tags to the end of <head>, so per-page Helmet tags lose position to the
      // static fallbacks in index.html. Rule: keep FIRST <title> (Helmet's
      // per-page one), keep LAST meta (description / og:* / twitter:*),
      // relocated right after <head>.
      const titleRe = /<title\b[\s\S]*?<\/title>/gi;
      let titleIndex = 0;
      let cleanHtml = html
        .replace(/<script\b[^>]*src=["'][^"']*(?:facebook\.net|facebook\.com)[^"']*["'][^>]*>\s*<\/script>/gi, '')
        .replace(titleRe, (m) => (titleIndex++ === 0 ? m : ''));

      const keepLastMeta = (src, attrPattern) => {
        const pattern = new RegExp(`<meta\\s+[^>]*${attrPattern}[^>]*>`, 'gi');
        const matches = [...src.matchAll(pattern)];
        if (matches.length <= 1) return src;
        const keep = matches[matches.length - 1][0];
        let out = src.replace(pattern, '');
        const headOpen = out.indexOf('<head');
        const insertAt = out.indexOf('>', headOpen) + 1;
        return out.slice(0, insertAt) + keep + out.slice(insertAt);
      };

      cleanHtml = keepLastMeta(cleanHtml, 'name=["\']description["\']');
      // Every og:* / twitter:* tag that index.html sets AND SEO.jsx sets again.
      const ogTags = ['title', 'description', 'url', 'type', 'image', 'site_name', 'locale'];
      const twitterTags = ['title', 'description', 'card', 'image', 'site'];
      for (const t of ogTags) {
        cleanHtml = keepLastMeta(cleanHtml, `property=["']og:${t}["']`);
      }
      for (const t of twitterTags) {
        cleanHtml = keepLastMeta(cleanHtml, `name=["']twitter:${t}["']`);
      }

      // Same "last wins" rule for <link rel="canonical">: Helmet appends the
      // per-route canonical after the static default, so keep only that one.
      const keepLastLink = (src) => {
        const pattern = /<link\s+[^>]*rel=["\']canonical["\'][^>]*>/gi;
        const matches = [...src.matchAll(pattern)];
        if (matches.length <= 1) return src;
        const keep = matches[matches.length - 1][0];
        let out = src.replace(pattern, '');
        const headOpen = out.indexOf('<head');
        const insertAt = out.indexOf('>', headOpen) + 1;
        return out.slice(0, insertAt) + keep + out.slice(insertAt);
      };
      cleanHtml = keepLastLink(cleanHtml);

      const outPath = outPathFor(route);

      await mkdir(dirname(outPath), { recursive: true });
      await writeFile(outPath, cleanHtml);
      console.log(`Saved: ${outPath}`);
    } catch (err) {
      console.error(`Failed to prerender ${route}:`, err.message);
      const fallbackHtml = cleanIndex;
      const outPath = outPathFor(route);
      await mkdir(dirname(outPath), { recursive: true });
      await writeFile(outPath, fallbackHtml);
      console.log(`Saved fallback for: ${route}`);
    }
  }

  await browser.close();
  server.close();
  console.log('\nPrerendering complete.');
}

prerender().catch(console.error);