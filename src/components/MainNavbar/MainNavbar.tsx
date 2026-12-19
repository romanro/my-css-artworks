'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { NAVIGATION } from '@/consts/navigation.consts';
import { NavButton } from './NavButton/NavButton';
import styles from './MainNavbar.module.scss';

export const MainNavbar = () => {
    const pathname = usePathname();
    const [compact, setCompact] = useState(false);

    useEffect(() => {
        // About scrolls inside its own container.
        const container = document.querySelector('[data-page-scroll]') ?? window;
        const update = () => {
            const offset = container instanceof Element ? container.scrollTop : window.scrollY;
            setCompact(offset > 32);
        };

        update();
        container.addEventListener('scroll', update, { passive: true });
        return () => container.removeEventListener('scroll', update);
    }, [pathname]);

    return (
        <nav className={styles.nav} aria-label='Main navigation' data-compact={compact}>
            <ul className={styles.menu}>
                {NAVIGATION.map(item => <NavButton key={item.id} {...item} />)}
            </ul>
        </nav>
    );
};
