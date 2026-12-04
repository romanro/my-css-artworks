import type { Coordinates } from './sky';

type LocationEnvironment = {
    geolocation?: Pick<Geolocation, 'getCurrentPosition'>;
    permissions?: Pick<Permissions, 'query'>;
    storage?: Pick<Storage, 'getItem' | 'setItem'>;
};

const requestKey = 'seasun-location-requested';

export async function requestCoordinates({ geolocation, permissions, storage }: LocationEnvironment): Promise<Coordinates | undefined> {
    if (!geolocation) return undefined;

    let alreadyRequested = false;
    try {
        alreadyRequested = storage?.getItem(requestKey) === 'true';
    } catch {
        // Storage may be disabled; the client also caches the request in memory.
    }

    if (alreadyRequested) {
        try {
            const permission = await permissions?.query({ name: 'geolocation' });
            if (permission?.state !== 'granted') return undefined;
        } catch {
            return undefined;
        }
    }

    try {
        storage?.setItem(requestKey, 'true');
    } catch {
        // A storage failure must not stop the clock fallback or geolocation.
    }

    return new Promise(resolve => {
        try {
            geolocation.getCurrentPosition(
                ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
                () => resolve(undefined),
                { enableHighAccuracy: false, maximumAge: 30 * 60 * 1000, timeout: 8000 },
            );
        } catch {
            resolve(undefined);
        }
    });
}
