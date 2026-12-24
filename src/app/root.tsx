/*
 * The document around every page, used by both languages. The small script sets the chosen
 * theme before the first paint. The policy is a meta tag because GitHub Pages cannot send
 * headers; inline scripts stay allowed for the hydration data of the export.
 */
import type { Viewport } from 'next';
import { fontVariables } from '@/fonts';
import type { Locale } from '@/lib/i18n';
import './globals.css';

const POLICY =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";
const THEME = `try{var t=localStorage.getItem('ezpace.theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1d3fd0',
};

export function Root({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={POLICY} />
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link
          rel="manifest"
          href={locale === 'pl' ? '/pl/site.webmanifest' : '/site.webmanifest'}
        />
        <script src="/pwa.js" defer />
      </head>
      <body>{children}</body>
    </html>
  );
}
