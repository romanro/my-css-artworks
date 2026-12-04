import { NAVIGATION } from '@/consts/navigation.consts';
import { NavButton } from './NavButton/NavButton';
import styles from './MainNavbar.module.scss';

export const MainNavbar = () => (
    <nav className={styles.nav} aria-label='Main navigation'>
        <ul className={styles.menu}>
            {NAVIGATION.map(item => <NavButton key={item.id} {...item} />)}
        </ul>
    </nav>
);
