/*
 * Loads the shared accessibility panel and the support button after React has taken over the
 * page, so their elements cannot disturb hydration. Their round buttons float only where a
 * wide window has an empty margin for them; elsewhere the header and the menu open the same
 * panel.
 */
'use client';

import { useEffect } from 'react';

const SCRIPTS = [
  { src: '/a11y/a11y-panel.js', accent: '#1d3fd0' },
  { src: '/support/support-button.js', accent: '' },
];

export function openAccessibility() {
  const toggle = document.querySelector<HTMLButtonElement>('.a11yp__toggle');
  /* The panel closes on a click outside of it, so it opens after the present click. */
  setTimeout(() => {
    if (toggle && toggle.getAttribute('aria-expanded') !== 'true') toggle.click();
  });
}

export function SharedWidgets() {
  useEffect(() => {
    for (const { src, accent } of SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = Object.assign(document.createElement('script'), { src, async: false });
      if (accent) script.dataset.accent = accent;
      document.body.appendChild(script);
    }
    /* Where the round button is hidden, closing the panel gives focus back to the header. */
    const back = (event: Event) => {
      const closes =
        event instanceof KeyboardEvent
          ? event.key === 'Escape'
          : (event.target as Element).closest?.('.a11yp__close');
      const toggle = document.querySelector<HTMLElement>('.a11yp__toggle');
      if (!closes || toggle?.getAttribute('aria-expanded') !== 'true') return;
      if (getComputedStyle(toggle).display !== 'none') return;
      setTimeout(() => document.querySelector<HTMLElement>('[data-open-accessibility]')?.focus());
    };
    document.addEventListener('keydown', back, true);
    document.addEventListener('click', back, true);
    return () => {
      document.removeEventListener('keydown', back, true);
      document.removeEventListener('click', back, true);
    };
  }, []);
  return null;
}
