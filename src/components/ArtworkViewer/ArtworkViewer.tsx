'use client';

import { crossbonesStory } from '@/artwork-components/Crossbones/CrossbonesStory';
import { sunsetStory } from '@/artwork-components/Sunset/SunsetStory';
import { ArtworkStory, type Story } from '@/components/ArtworkStory/ArtworkStory';
import type { Artwork, ArtworkId } from '@/models/artworks.models';

const stories: Record<ArtworkId, Story> = {
    crossbones: crossbonesStory,
    sunset: sunsetStory,
};

export function ArtworkViewer({ artwork }: { artwork: Artwork }) {
    return <ArtworkStory key={artwork.id} name={artwork.name} story={stories[artwork.id]} />;
}
