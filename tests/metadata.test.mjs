import './source-loader.mjs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
const { canonicalUrl, isIndexableDeployment, createPageMetadata } = await import('../src/utils/metadata.utils.ts');

test('canonical URLs discard demo parameters and fragments', () => {
    assert.equal(canonicalUrl('/about?skyDemo=1#top'), 'https://my-css-artworks.vercel.app/about');
    assert.equal(canonicalUrl('/'), 'https://my-css-artworks.vercel.app/');
});

test('only production deployment is indexable', () => {
    for (const value of [undefined, 'preview', 'development']) assert.equal(isIndexableDeployment(value), false);
    assert.equal(isIndexableDeployment('production'), true);
});

test('page fields and artwork image agree across search and social metadata', () => {
    const metadata = createPageMetadata({ title: 'Sunset — Pure CSS Art', description: 'A CSS sunset.', path: '/artworks/sunset', imagePath: '/artworks/sunset/opengraph-image', imageAlt: 'Sunset artwork' });
    assert.equal(metadata.title.absolute, 'Sunset — Pure CSS Art | Antifreez CSS Art');
    assert.equal(metadata.openGraph.title, metadata.title.absolute);
    assert.equal(metadata.twitter.title, metadata.title.absolute);
    assert.equal(metadata.openGraph.description, metadata.description);
    assert.equal(metadata.twitter.description, metadata.description);
    assert.equal(metadata.openGraph.url, 'https://my-css-artworks.vercel.app/artworks/sunset');
    assert.equal(metadata.openGraph.images[0].url, 'https://my-css-artworks.vercel.app/artworks/sunset/opengraph-image');
    assert.deepEqual(metadata.twitter.images, metadata.openGraph.images);
    assert.equal(metadata.twitter.card, 'summary_large_image');
});

test('explicit noindex remains in force on production', () => {
    const previous = process.env.VERCEL_ENV;
    process.env.VERCEL_ENV = 'production';
    try {
        assert.equal(createPageMetadata({title: 'Contact', description: 'Contact', path: '/contact', noIndex: true}).robots.index, false);
    } finally {
        if (previous === undefined) delete process.env.VERCEL_ENV;
        else process.env.VERCEL_ENV = previous;
    }
});
