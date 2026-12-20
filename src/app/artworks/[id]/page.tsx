import { StructuredData } from '@/components/StructuredData/StructuredData';
import { createArtworkGraph } from '@/utils/structured-data.utils';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/metadata.utils';
import { ArtworkViewer } from '@/components/ArtworkViewer/ArtworkViewer';
import { notFound } from 'next/navigation';
import { getArtworkById } from '@/utils/artwork.utils';
import { FC } from 'react';

type ArtworkDetailPageProps = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: ArtworkDetailPageProps): Promise<Metadata> {
    const { id } = await params;
    const artwork = getArtworkById(id);
    if (!artwork) notFound();
    return createPageMetadata({
        title: artwork.seoTitle ?? artwork.name,
        noIndex: artwork.draft,
        description: artwork.description ?? `${artwork.name}, an HTML and CSS illustration by Roman Rozanov.`,
        path: `/artworks/${artwork.id}`,
        imagePath: `/artworks/${artwork.id}/opengraph-image`,
        imageAlt: `${artwork.name} — pure CSS illustration by Roman Rozanov`,
    });
}

const ArtworkDetailPage: FC<ArtworkDetailPageProps> = async ({ params }) => {
    const { id } = await params;

    const artwork = getArtworkById(id);
    if (!artwork) notFound();

    return (
        <section>
            <StructuredData data={createArtworkGraph(artwork)} />
            <ArtworkViewer artwork={artwork} />
        </section>
    );
};

export default ArtworkDetailPage;
