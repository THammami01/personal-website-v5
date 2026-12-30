import { manifest } from '@/lib/manifest';

export const dynamic = 'force-static';

export function GET() {
  return manifest('de');
}
