import { StructuredData } from '@/components/StructuredData/StructuredData';
import { createGalleryGraph } from '@/utils/structured-data.utils';
import { ArtworksGallery } from '@/components/ArtworksGallery/ArtworksGallery';
import { GalleryArtworks } from '@/consts/artworks.consts';
import { ARTWORKS_DESK } from '@/consts/rootMetadata.consts';
import styles from './Artworks.module.scss';
import { createPageMetadata } from '@/utils/metadata.utils';

export const metadata = createPageMetadata({ title: 'CSS Art Gallery', description: ARTWORKS_DESK, path: '/artworks' });

export default function ArtworksPage() {
    return (
        <div className={styles.page} data-page-scroll>
            <StructuredData data={createGalleryGraph(GalleryArtworks)} />
            <header className={styles.header}>
                <h1>Artworks</h1>
                <p>Every piece is drawn with HTML and CSS.</p>
            </header>
            <ArtworksGallery artworks={GalleryArtworks} />
        </div>
    );
}
