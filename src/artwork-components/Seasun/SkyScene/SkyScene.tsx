'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { cnames } from '@/utils/cnames';
import { requestCoordinates } from '../utils/location';
import { getSkyColors, getSkyState, type Coordinates } from '../utils/sky';
import { SkyDemo } from '../SkyDemo/SkyDemo';
import styles from './SkyScene.module.scss';
import { useCssVariables } from '@/hooks/useCssVariables';

let locationRequest: Promise<Coordinates | undefined> | undefined;

function locate() {
    if (!locationRequest) {
        let storage: Storage | undefined;
        try {
            storage = window.sessionStorage;
        } catch {
            // Browsers can block session storage independently of geolocation.
        }
        locationRequest = requestCoordinates({
            geolocation: navigator.geolocation,
            permissions: navigator.permissions,
            storage,
        });
    }
    return locationRequest;
}

export function SkyScene({ children }: { children: ReactNode }) {
    const [now, setNow] = useState<Date | null>(null);
    const [coordinates, setCoordinates] = useState<Coordinates>();
    const [demoDate, setDemoDate] = useState<Date | null>(null);

    useEffect(() => {
        let active = true;
        const demoEnabled = new URLSearchParams(window.location.search).get('skyDemo') === '1';
        const update = () => {
            if (active) setNow(new Date());
        };
        const frame = requestAnimationFrame(() => {
            update();
            if (demoEnabled) {
                const evening = new Date();
                evening.setHours(21, 0, 0, 0);
                setDemoDate(evening);
            }
        });
        const interval = window.setInterval(() => {
            if (!document.hidden) update();
        }, 1000);
        const onVisibility = () => {
            if (!document.hidden) update();
        };
        document.addEventListener('visibilitychange', onVisibility);
        if (!demoEnabled) {
            locate().then(result => {
                if (active) setCoordinates(result);
            });
        }

        return () => {
            active = false;
            cancelAnimationFrame(frame);
            clearInterval(interval);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

    const selectedDate = demoDate ?? now;
    const sky = selectedDate ? getSkyState(selectedDate, demoDate ? undefined : coordinates) : null;

    const skyVariablesClass = useCssVariables(sky ? getSkyColors(sky) : null);

    const exitDemo = () => {
        setDemoDate(null);
        setNow(new Date());
        const url = new URL(window.location.href);
        url.searchParams.delete('skyDemo');
        window.history.replaceState(window.history.state, '', url);
        locate().then(setCoordinates);
    };

    return (
        <>
            <div className={cnames([styles.container, skyVariablesClass, demoDate ? styles.demo : ''])} data-sky-tone={sky && sky.daylight < 0.6 ? 'dark' : 'light'} aria-hidden='true'>
                <div className={styles.sky}>
                    <div className={styles.stars} />
                    <div className={styles.sun} />
                    <div className={styles.moon}>
                        <div className={styles.moonFace}>
                            <div className={styles.moonHalf} />
                            <div className={styles.moonTerminator} />
                        </div>
                    </div>
                </div>
                <div className={styles.sea}>
                    <div className={cnames([styles.reflection, styles.sunReflection])} />
                    <div className={cnames([styles.reflection, styles.moonReflection])} />
                </div>
                <div className={styles.cloudLayer}>{children}</div>
            </div>
            {demoDate && sky && (
                <SkyDemo date={demoDate} illumination={sky.moonIllumination.fraction} onChange={setDemoDate} onExit={exitDemo} />
            )}
        </>
    );
}
