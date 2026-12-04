import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import '../tests/source-loader.mjs';
const { SupportedArtworks } = await import('../src/consts/artworks.consts.ts');
const tracePath = resolve('.next/server/app/artworks/[id]/opengraph-image/route.js.nft.json');
const trace = JSON.parse(await readFile(tracePath, 'utf8'));
const included = new Set(trace.files.map(file => resolve(dirname(tracePath), file)));
for (const artwork of SupportedArtworks) {
    if (artwork.thumbnail) assert.ok(included.has(resolve('public/previews', artwork.thumbnail)), `${artwork.id}: preview must be bundled for serverless image rendering`);
}
console.log('PASS artwork previews are included in serverless build traces');
