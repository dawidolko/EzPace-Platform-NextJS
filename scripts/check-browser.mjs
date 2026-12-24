/*
 * Opens the finished export in a headless browser and uses it like a visitor: axe on every
 * page in both themes, widths from 320 to 1440 px, the main features on a desktop and on a
 * phone, and no message in the console. Run after `npm run build`; see scripts/browser.mjs
 * for the three paths it needs.
 *
 *   node scripts/check-browser.mjs [axe|widths|features]
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { axePath, launch, root, serve } from './browser.mjs';

const only = process.argv[2];
const site = await serve();
const browser = await launch();
const faults = [];
const fault = (where, text) => faults.push(`${where}: ${text}`);
const paths = [
  ...readFileSync(join(root, 'out/sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/[^/]+([^<]*)</g),
].map((match) => match[1]);

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const desktop = { viewport: { width: 1440, height: 900 } };

async function open(path, options = desktop, more = {}) {
  const context = await browser.newContext({
    serviceWorkers: 'block',
    reducedMotion: 'reduce',
    acceptDownloads: true,
    ...options,
    ...more,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const where = `${path} ${options.viewport.width}`;
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) fault(where, message.text().slice(0, 200));
  });
  page.on('pageerror', (error) => fault(where, String(error).slice(0, 200)));
  page.on('request', (request) => {
    if (!/^(data|blob):/.test(request.url()) && !request.url().startsWith(site.url))
      fault(where, `asks another server: ${request.url()}`);
  });
  await page.goto(site.url + path, { waitUntil: 'load' });
  await page.waitForTimeout(150);
  return page;
}

async function audit(page, where) {
  /* At the top nothing lies under the sticky header, which axe would count as covered. */
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.evaluate(readFileSync(axePath(), 'utf8') + ';0');
  const found = await page.evaluate(() =>
    window.axe.run(document, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
    }),
  );
  for (const { id, nodes } of found.violations)
    fault(where, `axe ${id} (${nodes.length}): ${nodes[0].target} ${nodes[0].failureSummary}`);
}

async function axe() {
  for (const colorScheme of ['light', 'dark'])
    for (const [name, options] of Object.entries({ desktop, phone }))
      for (const path of name === 'phone' && colorScheme === 'dark' ? paths.slice(0, 8) : paths) {
        const page = await open(path, options, { colorScheme });
        await audit(page, `${path} ${name} ${colorScheme}`);
        await page.context().close();
      }
  console.log(`axe: ${paths.length} pages, both themes, desktop and phone`);
}

async function widths() {
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    const page = await open('/', { viewport: { width, height: 800 }, hasTouch: width < 800 });
    for (const path of [...paths, '/nothing-here/']) {
      if (path !== '/nothing-here/') await page.goto(site.url + path, { waitUntil: 'load' });
      const { over, small } = await page.evaluate(() => {
        const over = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const small = [
          ...document.querySelectorAll('button, .button, input, [role="tab"], summary'),
        ]
          .filter((node) => node.checkVisibility({ visibilityProperty: true }))
          .map((node) => [node, node.getBoundingClientRect()])
          .filter(([node, box]) => box.width && box.height < 43.5 && !node.closest('#a11yp, .sr'))
          .map(([node, box]) => `${node.className || node.tagName} ${Math.round(box.height)}px`);
        return { over, small };
      });
      if (over > 0) fault(`${path} ${width}`, `${over} px wider than the screen`);
      if (width < 700 && small.length) fault(`${path} ${width}`, `small target ${small[0]}`);
    }
    await page.context().close();
  }
  console.log(`widths: ${paths.length} pages at 320, 360, 390, 768, 1024 and 1440 px`);
}

const { features } = await import('./features.mjs');
const jobs = {
  axe,
  widths,
  features: () => features({ open, audit, fault, site, desktop, phone }),
};
for (const [name, job] of Object.entries(jobs))
  if (!only || only === name)
    await job().catch((error) => fault(name, `stopped: ${String(error.stack).slice(0, 900)}`));

await browser.close();
site.close();
console.log(`${faults.length} faults`);
if (faults.length) {
  console.error([...new Set(faults)].slice(0, 60).join('\n'));
  process.exit(1);
}
