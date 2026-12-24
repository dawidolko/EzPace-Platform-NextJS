/*
 * Shared by the browser scripts: serves the finished export and opens a headless Chromium.
 *
 *   PLAYWRIGHT  path of playwright-core (default: the installed package)
 *   CHROME      path of a Chromium binary (default: the one Playwright installed)
 *   PORT        port of the file server (default: any free one)
 *   AXE         path of axe.min.js (default: the installed axe-core package)
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'out');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

/** A small file server that answers like GitHub Pages, 404 page included. */
export async function serve() {
  if (!existsSync(join(out, 'index.html'))) throw new Error('Run `npm run build` first.');
  const server = createServer((request, response) => {
    const path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname));
    let file = join(out, path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    const found = file.startsWith(out) && existsSync(file);
    if (!found) file = join(out, '404.html');
    response.writeHead(found ? 200 : 404, {
      'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
    });
    createReadStream(file).pipe(response);
  });
  await new Promise((done) => server.listen(Number(process.env.PORT ?? 0), '127.0.0.1', done));
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}

export async function launch() {
  const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright-core');
  return chromium.launch({ executablePath: process.env.CHROME });
}

export const axePath = () =>
  process.env.AXE ?? createRequire(import.meta.url).resolve('axe-core/axe.min.js');
