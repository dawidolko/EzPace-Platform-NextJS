/*
 * Reads every page of the finished export (out/) and checks what search engines, link
 * previews and assistive technology rely on. Run after `npm run build`.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out/', import.meta.url));
const site = 'https://ezpace.dawidolko.pl';
const faults = [];
const fault = (page, text) => faults.push(`${page}: ${text}`);
const walk = (folder) =>
  readdirSync(folder, { withFileTypes: true }).flatMap((item) =>
    item.isDirectory() ? walk(join(folder, item.name)) : [join(folder, item.name)],
  );
const all = (html, pattern) => [...html.matchAll(pattern)];
const plain = (text = '') =>
  text
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
const meta = (html, name) =>
  plain(html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1]);

const files = walk(root).filter((file) => file.endsWith('.html') && !/google\w+\.html$/.test(file));
const pages = new Map(
  files.map((file) => [
    '/' +
      relative(root, file)
        .replaceAll('\\', '/')
        .replace(/index\.html$/, ''),
    readFileSync(file, 'utf8'),
  ]),
);
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const listed = new Set(
  all(sitemap, /<loc>([^<]+)<\/loc>/g).map((match) => match[1].replace(site, '')),
);
const linked = new Set();
const titles = new Map();

/** Error pages are not in the sitemap and nothing links to them. */
const special = (path) => /^\/(404|_not-found|_global-not-found)/.test(path);

/** Whether an address of this site is a page or a file of the export. */
function exists(href) {
  const path = decodeURIComponent(href.split(/[?#]/)[0]);
  return pages.has(path) || (!path.endsWith('/') && existsSync(join(root, path)));
}

for (const [path, html] of pages) {
  const markup = html.replace(/<script[\s\S]*?<\/script>/g, '');
  const h1 = all(markup, /<h1[\s>]/g).length;
  if (h1 !== 1) fault(path, `${h1} h1 headings`);
  const ids = all(markup, /\sid="([^"]+)"/g).map((match) => match[1]);
  const repeated = ids.find((id, index) => ids.indexOf(id) !== index);
  if (repeated) fault(path, `id ${repeated} is used twice`);
  if (/<img (?![^>]*\balt=)/.test(markup)) fault(path, 'a picture without alt');
  if (
    /<(?:script|img|iframe)[^>]+src="https?:|<link rel="(?:stylesheet|preload|preconnect|dns-prefetch|icon)"[^>]+href="https?:/.test(
      html,
    )
  )
    fault(path, 'loads something from another server');
  for (const [, href] of all(markup, /(?:href|src)="(\/[^"]*)"/g)) {
    if (!exists(href)) fault(path, `broken link ${href}`);
    if (!special(path) && href.split(/[?#]/)[0] !== path) linked.add(href.split(/[?#]/)[0]);
  }
  if (special(path)) continue;

  const locale = path.startsWith('/pl/') ? 'pl' : 'en';
  if (!html.includes(`<html lang="${locale === 'pl' ? 'pl' : 'en'}"`))
    fault(path, 'wrong page language');
  const title = plain(html.match(/<title>([^<]*)<\/title>/)?.[1]);
  const description = meta(html, 'description');
  const hidden = /<meta name="robots" content="[^"]*noindex/.test(html);
  if (!title || title.length >= 60) fault(path, `title of ${title.length} characters`);
  if (title.split('EzPace').length > 2) fault(path, 'the title names the site twice');
  if (!description || description.length >= 155)
    fault(path, `description of ${description.length} characters`);
  if (!hidden) {
    if (titles.has(title)) fault(path, `same title as ${titles.get(title)}`);
    titles.set(title, path);
  }
  if (!html.includes(`<link rel="canonical" href="${site}${path}"`))
    fault(path, 'canonical address is wrong');

  const other = Object.fromEntries(
    all(html, /<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g).map((match) => [
      match[1].slice(0, 2) === 'x-' ? 'x-default' : match[1].slice(0, 2),
      match[2].replace(site, ''),
    ]),
  );
  for (const code of ['en', 'pl', 'x-default'])
    if (!other[code] || !pages.has(other[code])) fault(path, `no page behind hreflang ${code}`);
  if (other[locale] !== path) fault(path, 'hreflang does not name the page itself');

  const image = meta(html, 'og:image').replace(site, '');
  if (!image || !existsSync(join(root, image))) fault(path, `no preview picture ${image}`);
  if (meta(html, 'twitter:card') !== 'summary_large_image') fault(path, 'no large Twitter card');
  for (const [, json] of all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      if (/AggregateRating|"Review"|"Product"/.test(json))
        fault(path, 'invented products or ratings are marked as real');
      if (!data['@type']) fault(path, 'structured data without a type');
    } catch {
      fault(path, 'structured data cannot be read');
    }
  }
  if (!hidden && !/application\/ld\+json/.test(html)) fault(path, 'no structured data');
  if (listed.has(path) === hidden)
    fault(path, hidden ? 'hidden page is in the sitemap' : 'missing in the sitemap');
  const words = plain(markup.match(/<main[\s\S]*<\/main>/)?.[0]).split(' ').length;
  if (!hidden && words < 150) fault(path, `only ${words} words`);
  if (!/href="#main-content"/.test(markup) || !/id="main-content"/.test(markup))
    fault(path, 'no skip link');
}

for (const path of pages.keys())
  if (!special(path) && !linked.has(path)) fault(path, 'no other page links here');
for (const path of listed) if (!pages.has(path)) fault('sitemap', `${path} does not exist`);
if (!readFileSync(join(root, 'robots.txt'), 'utf8').includes(`${site}/sitemap.xml`))
  fault('robots.txt', 'does not name the sitemap');
for (const [, href] of all(readFileSync(join(root, 'llms.txt'), 'utf8'), /\]\((https:[^)]+)\)/g))
  if (href.startsWith(site) && !exists(href.replace(site, '')))
    fault('llms.txt', `broken link ${href}`);
for (const file of ['CNAME', '404.html', 'sw.js', 'site.webmanifest'])
  if (!existsSync(join(root, file))) fault('export', `${file} is missing`);

console.log(`${pages.size} pages, ${listed.size} in the sitemap, ${faults.length} faults`);
if (faults.length) {
  console.error(faults.slice(0, 60).join('\n'));
  process.exit(1);
}
