/* The visitor's plan with everything the views need, worked out once per change. */
'use client';

import { useMemo } from 'react';
import type { Locale } from '@/lib/i18n';
import { buildPlan, cleanMoves } from '@/lib/plan';
import { useStored } from '@/lib/store';
import { textsOf } from '@/content';
import type { Words } from '@/lib/describe';

export function usePlan(locale: Locale) {
  const state = useStored();
  const { settings, from, unit } = state;
  const plan = useMemo(() => buildPlan(settings, from), [settings, from]);
  const moves = useMemo(() => cleanMoves(plan, state.moves), [plan, state.moves]);
  const words = useMemo<Words>(() => ({ t: textsOf(locale), locale, unit }), [locale, unit]);
  return { ...state, plan, moves, words, t: words.t };
}
