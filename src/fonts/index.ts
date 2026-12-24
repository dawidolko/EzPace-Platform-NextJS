/*
 * The two faces of the site, both cut from Mona Sans: a wide heavy one for headings and big
 * numbers, and a normal one for everything else. Both are preloaded, 57 KB together.
 */
import localFont from 'next/font/local';

const display = localFont({
  src: './EzPaceDisplay-subset.woff2',
  weight: '600 800',
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

const text = localFont({
  src: './EzPaceText-subset.woff2',
  weight: '400 700',
  variable: '--font-text',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

export const fontVariables = `${display.variable} ${text.variable}`;
