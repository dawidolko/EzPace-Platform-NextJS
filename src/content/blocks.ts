/* The shape of longer texts. Links inside a text are written [words](page-key). */
import type { RaceId } from '@/lib/race';

export type Figure =
  | { kind: 'load'; race: RaceId; last?: number }
  | { kind: 'long'; race: RaceId }
  | { kind: 'paces'; race: RaceId }
  | { kind: 'weeks'; race: RaceId; last: number }
  | { kind: 'track'; race: RaceId };

export type Block =
  | { h: string }
  | { p: string }
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][]; caption: string } }
  | { figure: Figure; caption: string };

export type Source = { text: string; href?: string };
export type Article = {
  h1: string;
  lead: string;
  body: Block[];
  faq: [string, string][];
  sources?: Source[];
};
