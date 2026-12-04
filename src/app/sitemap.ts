import type { MetadataRoute } from 'next';
import { SupportedArtworks } from '@/consts/artworks.consts';
import { canonicalUrl } from '@/utils/metadata.utils';

export default function sitemap(): MetadataRoute.Sitemap {
    return ['/', '/about', '/artworks', ...SupportedArtworks.map(artwork => `/artworks/${artwork.id}`)].map(path => ({ url: canonicalUrl(path) }));
}
