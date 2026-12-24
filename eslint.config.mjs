/* ESLint: the Next.js rules, without the picture rule that needs a server. */
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['out/**', '.next/**', 'public/**', 'next-env.d.ts'] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  { rules: { '@next/next/no-img-element': 'off' } },
];

export default config;
