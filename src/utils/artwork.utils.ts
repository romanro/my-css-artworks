import { SupportedArtworks } from '@/consts/artworks.consts';
import { Artwork } from '@/models/artworks.models';

export const getArtworkById = (id: string): Artwork | undefined => {
    return SupportedArtworks.find((a) => a.id === id);
};
