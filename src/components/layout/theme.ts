/* The theme: the system decides until the visitor does. Applied before the first paint. */
'use client';

import { useSyncExternalStore } from 'react';

const KEY = 'ezpace.theme';
const listeners = new Set<() => void>();
const media = () => window.matchMedia('(prefers-color-scheme: dark)');
const read = () => {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === 'dark' : media().matches;
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  media().addEventListener('change', listener);
  return () => {
    listeners.delete(listener);
    media().removeEventListener('change', listener);
  };
}

export const useDark = () => useSyncExternalStore(subscribe, read, () => false);

export function toggleTheme() {
  const next = read() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* The choice then lasts for this page only. */
  }
  listeners.forEach((listener) => listener());
}
