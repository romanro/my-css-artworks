import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData/StructuredData';
import { createProfileGraph } from '@/utils/structured-data.utils';
import { ABOUT_ME_DESC } from '@/consts/rootMetadata.consts';
import { cnames } from '@/utils/cnames';
import styles from './About.module.scss';
import { createPageMetadata } from '@/utils/metadata.utils';

export const metadata = createPageMetadata({ title: 'About Roman Rozanov', description: ABOUT_ME_DESC, path: '/about' });

export default function AboutPage() {
    return (
        <div className={styles.page} data-page-scroll>
            <StructuredData data={createProfileGraph()} />
            <div className={styles.content}>
                <article
                    className={cnames([
                        'info-article',
                        styles.article,
                    ])}>
                    <h1 className={styles.accent}>Hi, I’m Roman Rozanov</h1>
                    <p>
                        I’m a front-end developer and tech lead with over 15 years of experience building websites.
                        I also have a background in graphic design and animation.
                    </p>
                    <p>
                        I started Antifreez CSS Art to bring those interests together. I draw each illustration in
                        this gallery with the same tools I use to build websites — HTML and CSS.
                    </p>
                    <h2>How I draw with code</h2>
                    <p>
                        Take a look at the grin in <Link href='/artworks/crossbones'>Crossbones</Link>.
                        Can you spot the gold tooth?
                    </p>
                    <p>
                        Each row of teeth is an HTML list, and each tooth is an item in that list. I use CSS to
                        shape the teeth, line them up along the jaw, and give one of them a gold finish.
                    </p>
                    <h2>Away from the screen</h2>
                    <p>
                        When I’m away from my keyboard, I love sailing my yacht, <em>Little Marie</em>, and
                        riding motorcycles.
                    </p>
                </article>
            </div>
        </div>
    );
}
