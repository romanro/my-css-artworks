import type { Artwork } from '@/models/artworks.models';

export const SupportedArtworks: Artwork[] = [
    { id: 'crossbones', name: 'Crossbones', thumbnail: 'crossbones.png', seoTitle: 'Crossbones — Animated Skull in CSS', description: 'Watch Roman Rozanov build a skull and crossbones in six HTML and CSS steps, from the first sketch to the animated glint on a gold tooth.' },
    { id: 'sunset', name: 'Sunset', thumbnail: 'sunset.png', draft: true, description: 'Preview Sunset, a work in progress by Roman Rozanov drawn with HTML and CSS.' },
];

export const GalleryArtworks = SupportedArtworks.filter(artwork => !artwork.draft);
