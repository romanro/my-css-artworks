import './source-loader.mjs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
const { serializeJsonLd, createSiteGraph, createProfileGraph, createGalleryGraph, createArtworkGraph } = await import('../src/utils/structured-data.utils.ts');

const artwork = { id: 'sunset', name: 'Sunset', thumbnail: 'sunset.png', description: 'CSS sunset' };

test('JSON-LD escapes HTML termination while preserving data', () => {
    const data = { name: '</script><script>alert(1)</script>' };
    const serialized = serializeJsonLd(data);
    assert.equal(serialized.includes('<'), false);
    assert.deepEqual(JSON.parse(serialized), data);
});

test('author identity is shared by site, profile, and artworks', () => {
    const graph = createSiteGraph()['@graph'];
    const person = graph.find(item => item['@type'] === 'Person');
    assert.equal(person['@id'], 'https://my-css-artworks.vercel.app/#person');
    assert.equal(graph.find(item => item['@type'] === 'WebSite').author['@id'], person['@id']);
    assert.equal(createProfileGraph().mainEntity['@id'], person['@id']);
    assert.equal(createArtworkGraph(artwork).creator['@id'], person['@id']);
});

test('gallery list follows registry additions without a second route list', () => {
    const gallery = createGalleryGraph([artwork, { id: 'crossbones', name: 'Crossbones' }]);
    assert.equal(gallery.mainEntity.numberOfItems, 2);
    assert.deepEqual(gallery.mainEntity.itemListElement.map(item => [item.position, item.url]), [
        [1, 'https://my-css-artworks.vercel.app/artworks/sunset'],
        [2, 'https://my-css-artworks.vercel.app/artworks/crossbones'],
    ]);
});

test('artwork schema describes its real canonical page and preview', () => {
    const data = createArtworkGraph(artwork);
    assert.equal(data['@type'], 'VisualArtwork');
    assert.equal(data.url, 'https://my-css-artworks.vercel.app/artworks/sunset');
    assert.equal(data.name, 'Sunset');
    assert.equal(data.image, 'https://my-css-artworks.vercel.app/previews/sunset.png');
    assert.equal('image' in createArtworkGraph({ id: 'crossbones', name: 'Crossbones' }), false);
});

test('Sunset remains addressable while hidden from the gallery', async () => {
    const { SupportedArtworks, GalleryArtworks } = await import('../src/consts/artworks.consts.ts');
    assert.ok(SupportedArtworks.some(item => item.id === 'sunset'));
    const list = createGalleryGraph(GalleryArtworks).mainEntity.itemListElement;
    assert.ok(list.some(item => item.name === 'Crossbones'));
    assert.ok(!list.some(item => item.name === 'Sunset'));
});
