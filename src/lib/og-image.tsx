import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { ogSize } from './og-size';
import { tracePath } from './trace';

const fontDir = path.join(process.cwd(), 'src', 'fonts', 'og');

/**
 * The Open Graph card, rendered at build time: the title in the condensed display cut,
 * one line below it and the trace along the bottom. Light theme colours.
 */
export async function ogImage({ title, line }: { title: string; line: string }) {
  const [display, text] = await Promise.all([
    readFile(path.join(fontDir, 'instrument-sans-600-84.ttf')),
    readFile(path.join(fontDir, 'instrument-sans-400.ttf')),
  ]);
  const long = title.length > 40;
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#ffffff',
        color: '#000000',
        padding: '64px 72px 56px',
        fontFamily: 'Text',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 28, color: '#585858' }}>tarekhammami.com</div>
        <div
          style={{
            marginTop: 28,
            fontFamily: 'Display',
            fontSize: long ? 76 : 112,
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 28, fontSize: 32, color: '#585858', maxWidth: 960 }}>{line}</div>
      </div>
      <svg width="1056" height="96" viewBox="0 0 1000 96" preserveAspectRatio="none">
        <path
          d={tracePath({ height: 96 })}
          fill="none"
          stroke="#f14801"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: 'Display', data: display, weight: 600, style: 'normal' },
        { name: 'Text', data: text, weight: 400, style: 'normal' },
      ],
    },
  );
}
