'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/Icon/Icon';
import { cnames } from '@/utils/cnames';
import styles from './NavButton.module.scss';

type NavButtonProps = {
    icon: string;
    label: string;
    href: string;
};

export const NavButton = ({ label, icon, href }: NavButtonProps) => {
    const pathname = usePathname();
    const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

    return (
        <li>
            <Link
                href={href}
                aria-current={pathname === href ? 'page' : active ? 'location' : undefined}
                className={cnames([styles.link, active ? styles.active : ''])}>
                <span className={styles.symbol} aria-hidden='true'><Icon name={icon} /></span>
                <span className={styles.label}>{label}</span>
            </Link>
        </li>
    );
};
