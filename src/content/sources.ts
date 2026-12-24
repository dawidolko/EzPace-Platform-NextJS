/* The works the site leans on, each checked before it was quoted. */
import type { Source } from './blocks';

export const SOURCES = {
  riegel: {
    text: 'P. S. Riegel, "Athletic Records and Human Endurance", American Scientist 69(3), 1981, 285–290. First published as "Time Predicting", Runner’s World, August 1977.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/7235349/',
  },
  vickers: {
    text: 'A. J. Vickers, E. A. Vertosick, "An empirical study of race times in recreational endurance runners", BMC Sports Science, Medicine and Rehabilitation 8:26, 2016.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5000509/',
  },
  foster: {
    text: 'C. Foster et al., "A new approach to monitoring exercise training", Journal of Strength and Conditioning Research 15(1), 2001, 109–115.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/11708692/',
  },
  bosquet: {
    text: 'L. Bosquet et al., "Effects of tapering on performance: a meta-analysis", Medicine and Science in Sports and Exercise 39(8), 2007, 1358–1365.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/17762369/',
  },
  buist: {
    text: 'I. Buist et al., "No effect of a graded training program on the number of running-related injuries in novice runners", American Journal of Sports Medicine 36(1), 2008, 33–39.',
    href: 'https://research.rug.nl/en/publications/no-effect-of-a-graded-training-program-on-the-number-of-running-r/',
  },
} satisfies Record<string, Source>;
