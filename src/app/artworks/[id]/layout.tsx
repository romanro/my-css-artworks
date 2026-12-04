import { ArtworksMenu } from '@/components/ArtworksMenu/ArtworksMenu';
import { SupportedArtworks } from '@/consts/artworks.consts';
import { getArtworkById } from '@/utils/artwork.utils';
import { notFound } from 'next/navigation';

type ArtworksLayoutProps = Readonly<{
    children: React.ReactNode;
    params: Promise<{ id: string }>;
}>;
export default async function ArtworksLayout({ children, params }: ArtworksLayoutProps) {
    const { id } = await params;
    const artwork = getArtworkById(id);
    if (!artwork) notFound();

    return (
        <div>
            <ArtworksMenu artworks={SupportedArtworks} selectedArtworkId={artwork.id} />
            {children}
        </div>
    );
}
