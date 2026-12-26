import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static HTML only: no Next.js server in production.
  output: 'export',
  // Every route becomes a folder with an index.html, which any static host serves.
  trailingSlash: true,
  // The runtime image optimizer needs a server. Images are optimized at build time instead.
  images: { unoptimized: true },
  experimental: {
    // EN and DE have separate root layouts (for <html lang>), so the 404 page needs its own document.
    globalNotFound: true,
  },
};

export default nextConfig;
