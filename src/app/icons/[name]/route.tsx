import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const dynamicParams = false;

/** The "t" of icon.png as a path, in the same 192 x 192 box. */
const letter =
  'M72 29H102V59.5H142.5V87H102V131Q102 141 112 141H140.5V167.5H106Q72 167.5 72 133V87H43.5V59.5H72Z';

/**
 * `scale` shrinks the letter around the centre. Android cuts maskable icons to a circle or another
 * shape, and iOS rounds the corners, so those two keep more space around it.
 */
const icons = {
  'app-512.png': { size: 512, scale: 1 },
  'maskable-512.png': { size: 512, scale: 0.8 },
  'apple-180.png': { size: 180, scale: 0.8 },
} as const;

type IconName = keyof typeof icons;

export const generateStaticParams = () => Object.keys(icons).map((name) => ({ name }));

/** The icons of the installed app that icon.png (192px) is too small or too tight for. */
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { size, scale } = icons[(await params).name as IconName];
  const shift = 96 * (1 - scale);
  return new ImageResponse(
    <svg width={size} height={size} viewBox="0 0 192 192">
      <rect width="192" height="192" fill="#ffffff" />
      <path d={letter} fill="#0a0a0a" transform={`translate(${shift} ${shift}) scale(${scale})`} />
    </svg>,
    { width: size, height: size },
  );
}
