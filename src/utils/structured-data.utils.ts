import type { Artwork } from '../models/artworks.models';
import { AUTHOR_NAME, SITE_NAME } from '../consts/site.consts';
import { canonicalUrl } from './metadata.utils';

const personId = `${canonicalUrl('/')}#person`;
const websiteId = `${canonicalUrl('/')}#website`;
const context = 'https://schema.org';

export const serializeJsonLd = (value: unknown): string => JSON.stringify(value).replace(/</g, '\\u003c');

export const createSiteGraph = () => ({
    '@context': context,
    '@graph': [
        { '@type': 'Person', '@id': personId, name: AUTHOR_NAME, url: canonicalUrl('/about') },
        { '@type': 'WebSite', '@id': websiteId, name: SITE_NAME, url: canonicalUrl('/'), inLanguage: 'en', author: { '@id': personId } },
    ],
});

export const createProfileGraph = () => ({
    '@context': context,
    '@type': 'ProfilePage',
    '@id': `${canonicalUrl('/about')}#page`,
    url: canonicalUrl('/about'),
    name: `About ${AUTHOR_NAME}`,
    mainEntity: { '@id': personId },
    isPartOf: { '@id': websiteId },
});

export const createGalleryGraph = (artworks: readonly Artwork[]) => ({
    '@context': context,
    '@type': 'CollectionPage',
    '@id': `${canonicalUrl('/artworks')}#page`,
    url: canonicalUrl('/artworks'),
    name: 'CSS Art Gallery',
    isPartOf: { '@id': websiteId },
    mainEntity: {
        '@type': 'ItemList',
        numberOfItems: artworks.length,
        itemListElement: artworks.map((artwork, index) => ({ '@type': 'ListItem', position: index + 1, name: artwork.name, url: canonicalUrl(`/artworks/${artwork.id}`) })),
    },
});

export const createArtworkGraph = (artwork: Artwork) => ({
    '@context': context,
    '@type': 'VisualArtwork',
    '@id': `${canonicalUrl(`/artworks/${artwork.id}`)}#artwork`,
    url: canonicalUrl(`/artworks/${artwork.id}`),
    name: artwork.name,
    description: artwork.description,
    ...(artwork.thumbnail ? { image: canonicalUrl(`/previews/${artwork.thumbnail}`) } : {}),
    creator: { '@id': personId },
    artMedium: 'HTML and CSS',
    isPartOf: { '@id': websiteId },
});
