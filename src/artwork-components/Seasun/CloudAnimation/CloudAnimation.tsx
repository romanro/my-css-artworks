import React, { FC } from 'react';
import styles from './CloudAnimation.module.scss';
import { Cloud } from '../Cloud/Cloud';
import { getRandom } from '@/utils/randomizer';
const CloudAnimation: FC = () => {
    const numClouds = Math.floor(getRandom(6, 13));

    return (
        <div className={`w-screen overflow-hidden relative ${styles.clouds}`}>
            {Array.from({ length: numClouds }).map((_, i) => (
                <Cloud key={i} progress={(i + 0.5) / numClouds} />
            ))}
        </div>
    );
};

export { CloudAnimation };
