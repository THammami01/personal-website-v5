// Serves the static export in out/ the way a static host does: folders resolve to
// index.html, missing paths get 404.html with status 404. Follows the redirects and rewrites in
// vercel.json (exact addresses only). For local checks and tests only.
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';

const root = path.resolve('out');
const port = Number(process.env.PORT ?? 4174);
const { redirects, rewrites } = JSON.parse(await readFile('vercel.json', 'utf8'));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

async function resolve(urlPath) {
  const file = path.join(root, decodeURIComponent(urlPath));
  if (!file.startsWith(root)) return undefined;
  const info = await stat(file).catch(() => undefined);
  if (info?.isFile()) return file;
  if (info?.isDirectory()) {
    if (!urlPath.endsWith('/')) return { redirect: `${urlPath}/` };
    const index = path.join(file, 'index.html');
    if (await stat(index).catch(() => undefined)) return index;
  }
  return undefined;
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  const redirect = redirects.find(({ source }) => source === pathname);
  if (redirect) {
    res.writeHead(redirect.permanent ? 308 : 307, { Location: redirect.destination }).end();
    return;
  }
  const found = await resolve(pathname);
  if (found && typeof found === 'object') {
    res.writeHead(308, { Location: found.redirect }).end();
    return;
  }
  const rewrite = rewrites.find(({ source }) => source === pathname);
  if (!found && rewrite) {
    const upstream = await fetch(rewrite.destination).catch(() => undefined);
    const type = upstream?.headers.get('content-type') ?? 'text/plain';
    res.writeHead(upstream?.status ?? 502, { 'Content-Type': type });
    res.end(upstream && Buffer.from(await upstream.arrayBuffer()));
    return;
  }
  const file = found ?? path.join(root, '404.html');
  res.writeHead(found ? 200 : 404, {
    'Content-Type': types[path.extname(file)] ?? 'application/octet-stream',
  });
  createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => {
  console.log(`Serving out/ at http://127.0.0.1:${port}/`);
});
