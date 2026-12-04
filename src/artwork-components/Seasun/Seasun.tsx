import React, { FC } from 'react';
import { CloudAnimation } from './CloudAnimation/CloudAnimation';
import { SkyScene } from './SkyScene/SkyScene';

export const Seasun: FC = () => {
    return (
        <SkyScene>
            <CloudAnimation />
        </SkyScene>
    );
};
