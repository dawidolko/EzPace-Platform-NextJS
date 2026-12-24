/*
 * Makes every picture that shows the site from the site itself: the share picture of each
 * page (public/og), the app icons and the pictures of the README. Run after `npm run build`,
 * then build again so the new files are in the export. Paths: see scripts/browser.mjs.
 * The short film of the README also needs Python with Pillow (PYTHON, default python3).
 *
 *   node scripts/render-images.mjs [og|icons|readme]
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { launch, root, serve } from './browser.mjs';
import '../tests/register.mjs';

const { PAGE_KEYS, pathOf } = await import('../src/lib/routes.ts');

const only = process.argv[2];
const site = await serve();
const browser = await launch();
const file = (...parts) => {
  const path = join(root, ...parts);
  mkdirSync(join(path, '..'), { recursive: true });
  return path;
};
const open = async (path, width, height, more = {}) => {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
    ...more,
  });
  await page.goto(site.url + path, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  return page;
};

/** The browser itself writes WebP, so no picture library is needed. */
async function webp(png, path, quality = 0.86) {
  const page = await browser.newPage();
  const data = await page.evaluate(
    async ([source, quality]) => {
      const image = new Image();
      image.src = source;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', quality);
    },
    [`data:image/png;base64,${png.toString('base64')}`, quality],
  );
  writeFileSync(path, Buffer.from(data.split(',')[1], 'base64'));
  await page.close();
}

/** What a share picture shows, by page: the thing itself, taken from the page. */
const SHOWN = [
  [/^(home|plan|about|guides)$/, '/', '.hero__track--wide svg'],
  [/^plans/, null, 'main svg.shape'],
  [/^splits$/, null, '.tool__out .splits'],
  [/^predictor$/, null, '.tool__out .splits'],
  [/^guide-/, null, 'main .columns, main .paces, main svg.shape, main svg.track'],
];

async function og() {
  const pages = PAGE_KEYS.flatMap((key) =>
    ['en', 'pl'].map((locale) => ({ key, locale, path: pathOf(key, locale) })),
  );
  for (const { key, locale, path } of pages) {
    const [, from, selector] = SHOWN.find(([pattern]) => pattern.test(key));
    const page = await open(from ? (locale === 'pl' ? '/pl/' : '/') : path, 1200, 630);
    const thing = await page.evaluate((query) => {
      const node = document.querySelector(query);
      return { html: node?.outerHTML ?? '', name: node?.getAttribute('class') ?? '' };
    }, selector);
    if (!thing.html) throw new Error(`Nothing to show for ${key} (${selector})`);
    if (from) await page.goto(site.url + path, { waitUntil: 'load' });
    await page.evaluate(({ html, name }) => {
      const title = document.querySelector('h1').textContent;
      const logo = document.querySelector('.logo').outerHTML;
      const track = /track/.test(name);
      const shape = /shape/.test(name);
      document.body.innerHTML = `<div class="share${track ? ' share--track' : shape ? ' share--shape' : ''}">
        ${logo}<h1></h1><div class="share__thing${track ? ' hero' : shape ? ' plan-head' : ''}">${html}</div></div>
        <style>
          .share { position: fixed; inset: 0; overflow: hidden; background: #1d3fd0; color: #fff; --logo: #fff; --logo-line: #d8f31c }
          .share .logo { position: absolute; left: 64px; top: 48px; color: #fff; transform: scale(1.35); transform-origin: 0 0 }
          .share h1 { position: absolute; left: 64px; top: 130px; width: 520px; font-size: 62px; line-height: 1.04; color: #fff }
          .share__thing { position: absolute; right: 0; top: 0; bottom: 0; width: 520px; padding: 52px 44px; background: #fff; color: #0c1440; overflow: hidden; border: 0 }
          .share--track h1 { top: 122px; width: 1000px; }
          .share--track .share__thing { left: 60px; right: 60px; top: 232px; width: auto; padding: 0; background: none }
          .share--shape h1 { width: 1040px }
          .share--shape .share__thing { left: 64px; right: 64px; top: 300px; width: auto; padding: 0; background: none }
          .share--shape .share__thing svg { width: 100%; height: 278px; border-bottom: 5px solid #d8f31c }
          .share .splits { font-size: 21px }
          .share .columns { margin-top: 90px; transform: scale(1, 1.5); transform-origin: 0 0 }
        </style>`;
      document.querySelector('.share h1').textContent = title;
    }, thing);
    await page.waitForTimeout(80);
    await page.screenshot({
      path: file('public/og', locale, `${key}.jpg`),
      type: 'jpeg',
      quality: 82,
    });
    await page.close();
  }
  console.log(`${pages.length} share pictures`);
}

async function icons() {
  const svg = readFileSync(join(root, 'public/favicon.svg'), 'utf8');
  const square = svg.replace(/ rx="14"/, '');
  const draw = async (name, size, source, inset = 0) => {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(
      `<style>body{margin:0;background:${inset ? '#1d3fd0' : 'transparent'};display:grid;place-items:center;height:100vh}svg{width:${100 - inset}vw;display:block}</style>${source}`,
    );
    await page.screenshot({ path: file('public', name), omitBackground: true });
    await page.close();
  };
  await draw('icon-192.png', 192, svg);
  await draw('icon-512.png', 512, svg);
  await draw('icon-maskable-512.png', 512, square, 16);
  await draw('apple-touch-icon.png', 180, square);
}

const PLAN = '/plan/?race=half&date=2027-04-18&from=10k-50:00&days=4&long=12&day=7';

async function readme() {
  const shots = [
    ['docs/screenshots/home.webp', '/', 1440, 1000],
    ['docs/screenshots/builder.webp', PLAN, 1440, 1000],
    ['docs/screenshots/builder-dark.webp', PLAN, 1440, 1000, { colorScheme: 'dark' }],
    ['docs/screenshots/load.webp', PLAN, 1440, 1000, {}, '.toolbar label:has-text("Load")'],
    ['docs/screenshots/splits.webp', '/race-splits/', 1440, 1000],
    ['docs/screenshots/predictor.webp', '/race-time-predictor/', 1440, 1000],
    ['docs/screenshots/plan-page.webp', '/training-plans/half-marathon/', 1440, 1000],
    ['docs/screenshots/guide.webp', '/guides/how-long-is-a-long-run/', 1440, 1000],
  ];
  const phone = { deviceScaleFactor: 2, hasTouch: true, isMobile: true };
  for (const [name, path, state, click] of [
    ['phone-home', '/'],
    ['phone-builder', PLAN, {}, '.calendar [data-type="interval"]'],
    ['phone-dark', PLAN, { colorScheme: 'dark' }],
  ])
    shots.push([`docs/screenshots/${name}.webp`, path, 390, 844, { ...phone, ...state }, click]);
  shots.push(['docs/readme/desktop.webp', '/', 1440, 900]);
  shots.push(['docs/readme/mobile.webp', '/', 390, 844, phone]);
  shots.push(['docs/readme/banner.webp', '/', 1440, 846]);
  for (const [path, address, width, height, more, click] of shots) {
    const page = await open(address, width, height, more);
    if (click) await page.click(click);
    await page.waitForTimeout(250);
    await webp(await page.screenshot(), file(path));
    await page.close();
  }

  /* The film: the lap counts back, then the race changes. */
  const frames = mkdtempSync(join(tmpdir(), 'film-'));
  const page = await browser.newPage({
    viewport: { width: 1200, height: 800 },
    serviceWorkers: 'block',
  });
  await page.goto(site.url, { waitUntil: 'load' });
  let count = 0;
  const film = async (total) => {
    for (let index = 0; index < total; index += 1) {
      await page.screenshot({ path: join(frames, `${String(count++).padStart(3, '0')}.png`) });
      await page.waitForTimeout(40);
    }
  };
  await film(24);
  await page.getByRole('radio', { name: 'Marathon', exact: true }).check();
  await film(24);
  await page.close();
  const made = spawnSync(process.env.PYTHON ?? 'python3', [
    '-c',
    `import glob,sys
from PIL import Image
f=[Image.open(p).convert('RGB').resize((900,600)) for p in sorted(glob.glob(sys.argv[1]+'/*.png'))]
f[0].save(sys.argv[2],save_all=True,append_images=f[1:],duration=130,loop=0,quality=70,method=6)`,
    frames,
    file('docs/readme/demo.webp'),
  ]);
  if (made.status) console.error(String(made.stderr));
  console.log(`${shots.length} pictures and a film for the README`);
}

for (const [name, job] of Object.entries({ og, icons, readme }))
  if (!only || only === name) await job();
await browser.close();
site.close();
