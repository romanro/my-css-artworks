import { ArtworkDescription } from '@/components/ArtworkDescription/ArtworkDescription';
import { ArtworkViewer } from '@/components/ArtworkViewer/ArtworkViewer';
import { notFound } from 'next/navigation';
import { getArtworkById } from '@/utils/artwork.utils';
import { FC } from 'react';

type ArtworkDetailPageProps = {
    params: Promise<{ id: string }>;
};

const ArtworkDetailPage: FC<ArtworkDetailPageProps> = async ({ params }) => {
    const { id } = await params;

    const artwork = getArtworkById(id);
    if (!artwork) notFound();

    return (
        <section>
            <ArtworkViewer artworkId={artwork.id} />
            <ArtworkDescription artwork={artwork} />
        </section>
    );
};

export default ArtworkDetailPage;
