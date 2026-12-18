import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const publicDir = join(root, 'public');
const routes = ['/', '/produk', '/suku-cadang', '/servis', '/sustainability', '/human-capital'];
const routeFile = path => join(dist, path, 'index.html');
const htmlByRoute = new Map();

function filesIn(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? filesIn(path) : [path];
  });
}

function resolveLocal(raw, base, source) {
  const url = new URL(raw.replaceAll('&amp;', '&'), `https://harfia.test${base}`);
  if (url.origin !== 'https://harfia.test') return;
  const pathname = decodeURIComponent(url.pathname);
  let file = join(dist, pathname);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  assert.ok(existsSync(file) && statSync(file).isFile(), `${source}: missing ${raw}`);
  if (url.hash && file.endsWith('.html')) {
    const id = decodeURIComponent(url.hash.slice(1));
    const html = readFileSync(file, 'utf8');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.ok(ids.includes(id), `${source}: missing anchor ${raw}`);
  }
}

for (const route of routes) {
  const html = readFileSync(routeFile(route), 'utf8');
  htmlByRoute.set(route, html);
  assert.match(html, /<html lang="id">/, `${route}: language`);
  assert.match(html, /<title>[^<]+<\/title>/, `${route}: title`);
  assert.match(html, /name="description" content="[^"]+"/, `${route}: description`);
  assert.match(html, /<h1(?:\s|>)/, `${route}: server-rendered heading`);
  assert.match(html, /<astro-island[^>]+client="load"/, `${route}: React hydration`);
}

const redirect = readFileSync(routeFile('/pengadaan'), 'utf8');
assert.match(redirect, /http-equiv="refresh" content="0;url=\/produk"/);
htmlByRoute.set('/pengadaan', redirect);

let linkCount = 0;
for (const [route, html] of htmlByRoute) {
  for (const [, raw] of html.matchAll(/\b(?:href|src|component-url|renderer-url)="([^"<>]+)"/g)) {
    if (!/^(?:\/(?!\/)|#)/.test(raw)) continue;
    resolveLocal(raw, route, route);
    linkCount++;
  }
}

const cssFiles = filesIn(join(dist, '_astro')).filter(file => file.endsWith('.css'));
for (const file of cssFiles) {
  const css = readFileSync(file, 'utf8');
  for (const [, raw] of css.matchAll(/url\(["']?(\/(?!\/)[^\s"')]+)["']?\)/g)) {
    resolveLocal(raw, '/', relative(dist, file));
    linkCount++;
  }
}

const hash = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const assets = filesIn(publicDir);
for (const file of assets) {
  const path = relative(publicDir, file);
  const built = join(dist, path);
  assert.ok(existsSync(built), `Missing public file: ${path}`);
  assert.equal(hash(built), hash(file), `Changed public file: ${path}`);
}

const video = readFileSync(join(dist, 'assets/products/x50-inspection/orbit-alpha.mov'));
assert.equal(video.length, 22472164);
assert.equal(createHash('sha1').update(`blob ${video.length}\0`).update(video).digest('hex'), 'ca843f58270c8a1434c6887b9fe774b8898d98ba');

console.log(`PASS: ${routes.length} statically rendered pages, 1 redirect, ${linkCount} local references, ${assets.length} byte-identical public files, original X50 video.`);
