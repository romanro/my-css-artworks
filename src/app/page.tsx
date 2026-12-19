import { createPageMetadata } from '@/utils/metadata.utils';
import { SITE_DESCRIPTION } from '@/consts/site.consts';
import { Logo } from '@/components/Logo/Logo';
import styles from './Home.module.scss';

export const metadata = createPageMetadata({ title: 'Antifreez CSS Art — Pure CSS Illustrations & Animations', description: SITE_DESCRIPTION, path: '/' });

export default function Home() {
    return (
        <div className={styles.home}>
            <Logo />
            <p className={styles.intro}>
                Hi, I’m Roman. I draw everything here, from sunsets to skulls, with just HTML and CSS.
            </p>
        </div>
    );
}
