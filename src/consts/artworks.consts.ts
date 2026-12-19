import type { Artwork } from '@/models/artworks.models';

export const SupportedArtworks: Artwork[] = [
    { id: 'crossbones', name: 'Crossbones', thumbnail: 'crossbones.png', description: 'A skull and crossbones illustration drawn with HTML and CSS by Roman Rozanov.' },
    { id: 'sunset', name: 'Sunset', thumbnail: 'sunset.png', description: 'A sunset illustration created with HTML and CSS by Roman Rozanov.' },
];

export const GalleryArtworks = SupportedArtworks.filter(artwork => artwork.id !== 'sunset');
