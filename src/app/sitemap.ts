import type { MetadataRoute } from 'next';
import { GalleryArtworks } from '@/consts/artworks.consts';
import { canonicalUrl } from '@/utils/metadata.utils';

export default function sitemap(): MetadataRoute.Sitemap {
    return ['/', '/about', '/artworks', ...GalleryArtworks.map(artwork => `/artworks/${artwork.id}`)].map(path => ({ url: canonicalUrl(path) }));
}
