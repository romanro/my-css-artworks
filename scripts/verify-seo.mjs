import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import '../tests/source-loader.mjs';
const { SupportedArtworks, GalleryArtworks } = await import('../src/consts/artworks.consts.ts');

const base = process.argv[2] ?? 'http://localhost:3100';
const origin = 'https://my-css-artworks.vercel.app';
const production = process.argv.includes('--production');
const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decode(value)]));
async function request(path, status = 200) {
    const response = await fetch(new URL(path, base), { headers: { 'user-agent': 'Twitterbot/1.0' } });
    assert.equal(response.status, status, `${path}: HTTP status`);
    return response;
}
async function png(path, width, height, saveName) {
    const response = await request(path);
    assert.match(response.headers.get('content-type'), /image\/png/);
    const buffer = Buffer.from(await response.arrayBuffer());
    assert.equal(buffer.subarray(1, 4).toString(), 'PNG');
    assert.equal(buffer.readUInt32BE(16), width, `${path}: width`);
    assert.equal(buffer.readUInt32BE(20), height, `${path}: height`);
    if (saveName) {
        await mkdir('/tmp/css-art-seo-cards', { recursive: true });
        await writeFile(`/tmp/css-art-seo-cards/${saveName}.png`, buffer);
    }
}
const paths = ['/', '/about', '/artworks', ...SupportedArtworks.map(a => `/artworks/${a.id}`)];
const indexablePaths = ['/', '/about', '/artworks', ...GalleryArtworks.map(a => `/artworks/${a.id}`)];
const titles = new Set();
const descriptions = new Set();
for (const path of [...paths, '/contact', '/?skyDemo=1', '/artworks/sunset?skyDemo=1']) {
    const html = await (await request(path)).text();
    const metas = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => attributes(tag));
    const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag));
    const meta = key => metas.find(item => item.name === key || item.property === key)?.content;
    const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '');
    assert.ok(title.length > 0, `${path}: title`);
    if (!path.includes('?')) { assert.ok(!titles.has(title), `${path}: unique title`); titles.add(title); }
    assert.ok(meta('description')?.length > 20, `${path}: description`);
    if (!path.includes('?')) {
        assert.ok(!descriptions.has(meta('description')), `${path}: unique description`);
        descriptions.add(meta('description'));
    }
    assert.equal(meta('og:title'), title, `${path}: social title`);
    assert.equal(meta('twitter:title'), title, `${path}: Twitter title`);
    assert.equal(meta('og:description'), meta('description'));
    assert.equal(meta('twitter:description'), meta('description'));
    const clean = path.split('?')[0];
    assert.deepEqual(links.filter(item => item.rel === 'canonical').map(item => new URL(item.href).href), [origin + clean]);
    assert.equal(new URL(meta('og:url')).href, origin + clean);
    assert.equal(meta('twitter:card'), 'summary_large_image');
    const imagePath = clean.startsWith('/artworks/') ? `${clean}/opengraph-image` : '/opengraph-image';
    assert.equal(meta('og:image'), origin + imagePath, `${path}: correct artwork image`);
    assert.equal(meta('twitter:image'), meta('og:image'));
    assert.ok(meta('og:image:alt'));
    const robots = metas.filter(item => item.name === 'robots').map(item => item.content).join(',');
    assert.match(robots, !indexablePaths.includes(clean) || !production ? /noindex/ : /(?:^|,)\s*index/);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(([, json]) => JSON.parse(json));
    assert.ok(schemas.some(data => data['@graph']?.some(node => node['@type'] === 'WebSite')));
    const expectedType = clean === '/about' ? 'ProfilePage' : clean === '/artworks' ? 'CollectionPage' : clean.startsWith('/artworks/') ? 'VisualArtwork' : null;
    if (expectedType) assert.ok(schemas.some(data => data['@type'] === expectedType), `${path}: schema`);
    console.log(`PASS ${path}`);
}
await request('/artworks/unknown', 404);
await request('/artworks/unknown/opengraph-image', 404);
const sitemap = await (await request('/sitemap.xml')).text();
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url).sort(), indexablePaths.map(path => origin + path).sort());
assert.ok(!sitemap.includes('<lastmod>'));
const robots = await (await request('/robots.txt')).text();
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert.ok(robots.includes(production ? 'Allow: /' : 'Disallow: /'));
await png('/opengraph-image', 1200, 630, 'default');
for (const artwork of SupportedArtworks) await png(`/artworks/${artwork.id}/opengraph-image`, 1200, 630, artwork.id);
const manifest = await (await request('/manifest.webmanifest')).json();
for (const icon of manifest.icons) {
    const [width, height] = icon.sizes.split('x').map(Number);
    await png(icon.src, width, height);
}
await png('/apple-icon', 180, 180);
console.log('PASS sitemap, robots, social cards, manifest, and icons');
