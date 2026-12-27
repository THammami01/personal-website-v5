import type { NextConfig } from 'next';
import { inProgress } from './src/content/in-progress';
import { isProduction } from './src/lib/env';

// The case study routes end in `.work.tsx`. A static export cannot have a dynamic route without
// pages, so a production build leaves these routes out while no case study is public. Next.js loads
// the font early only on routes called `page.tsx`: rename these once the case studies are public.
const caseStudyRoutes = isProduction && inProgress.has('work') ? [] : ['work.tsx'];

const nextConfig: NextConfig = {
  // Static HTML only: no Next.js server in production.
  output: 'export',
  // Every route becomes a folder with an index.html, which any static host serves.
  trailingSlash: true,
  pageExtensions: ['ts', 'tsx', ...caseStudyRoutes],
  // The runtime image optimizer needs a server. Images are optimized at build time instead.
  images: { unoptimized: true },
  experimental: {
    // EN and DE have separate root layouts (for <html lang>), so the 404 page needs its own document.
    globalNotFound: true,
  },
};

export default nextConfig;
