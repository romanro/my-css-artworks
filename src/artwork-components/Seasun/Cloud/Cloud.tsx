import { getRandom } from '@/utils/randomizer';
import { FC } from 'react';
import styles from './Cloud.module.scss';

export const Cloud: FC<{ progress: number }> = ({ progress }) => {
    const numParts = Math.floor(getRandom(3, 15));
    const variant = Math.floor(getRandom(0, 16));

    return (
        <div
            className={styles.animateCloud}
            data-variant={variant}
            data-progress={Math.min(23, Math.floor(progress * 24))}>
            {Array.from({ length: numParts }).map((_, i) => (
                <div key={i} className={styles.part} data-part={Math.floor(getRandom(0, 24))} />
            ))}
        </div>
    );
};
