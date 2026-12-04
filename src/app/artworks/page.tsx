import { StructuredData } from '@/components/StructuredData/StructuredData';
import { createGalleryGraph } from '@/utils/structured-data.utils';
import { ArtworkPageText } from '@/components/ArtworkPageText/ArtworkPageText';
import { ArtworksGallery } from '@/components/ArtworksGallery/ArtworksGallery';
import { SupportedArtworks } from '@/consts/artworks.consts';
import { ARTWORKS_DESK } from '@/consts/rootMetadata.consts';
import { cnames } from '@/utils/cnames';
import { createPageMetadata } from '@/utils/metadata.utils';

export const metadata = createPageMetadata({ title: 'CSS Art Gallery', description: ARTWORKS_DESK, path: '/artworks' });

export default function ArtworksPage() {
    return (
        <div className='grid grid-cols-1 pt-[50px] md:grid-cols-9 gap-2 p-4 md:p-6 max-w-screen-xl mx-auto md:p-12 md:pt-[200px] bg-white/20 dark:bg-black/20'>
            <StructuredData data={createGalleryGraph(SupportedArtworks)} />
            <article className={cnames(['info-article', 'md:col-span-4 text-blue-900'])}>
                <ArtworkPageText />
            </article>
            <section className='md:col-span-5'>
                <ArtworksGallery artworks={SupportedArtworks} />
            </section>
        </div>
    );
}
