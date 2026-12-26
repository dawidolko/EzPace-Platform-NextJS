/* Next.js settings.
   output: Static export: the whole site is rendered at build time and published to GitHub Pages. There is no
   backend to run.
   unoptimized: The next/image optimizer does not run under `output: 'export'`. */
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  experimental: { globalNotFound: true },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
