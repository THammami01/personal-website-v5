// Writes the two one-page placeholder CVs (BRIEF.md section 9) at their final paths.
// No dependencies: a minimal PDF 1.4 file with one page of Helvetica text.
// Replaced by the real CVs in Step 4; src/content/cv.ts flags them as placeholders.
import { writeFile } from 'node:fs/promises';

const files = [
  {
    path: 'public/cv/tarek-hammami-cv-en.pdf',
    title: 'Tarek Hammami, CV (placeholder)',
    lines: ['Placeholder: replaced in Step 4', 'English CV of Tarek Hammami'],
  },
  {
    path: 'public/cv/tarek-hammami-lebenslauf-de.pdf',
    title: 'Tarek Hammami, Lebenslauf (Platzhalter)',
    lines: ['Placeholder: replaced in Step 4', 'Lebenslauf von Tarek Hammami (Deutsch)'],
  },
];

const escape = (text) => text.replace(/[\\()]/g, (c) => `\\${c}`);

function pdf({ title, lines }) {
  const stream = [
    'BT',
    '/F1 28 Tf 72 740 Td',
    `(${escape(lines[0])}) Tj`,
    '/F1 14 Tf 0 -36 Td',
    `(${escape(lines[1])}) Tj`,
    'ET',
  ].join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}\nendstream`,
    `<< /Title (${escape(title)}) /Producer (scripts/make-placeholder-cvs.mjs) >>`,
  ];
  let body = '%PDF-1.4\n';
  const offsets = objects.map((object, i) => {
    const offset = Buffer.byteLength(body, 'latin1');
    body += `${i + 1} 0 obj\n${object}\nendobj\n`;
    return offset;
  });
  const xref = Buffer.byteLength(body, 'latin1');
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  body += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('');
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(body, 'latin1');
}

for (const file of files) {
  await writeFile(file.path, pdf(file));
  console.log(`wrote ${file.path}`);
}
