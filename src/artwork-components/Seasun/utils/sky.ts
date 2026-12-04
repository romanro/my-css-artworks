import { getMoonIllumination, getMoonPosition, getPosition } from 'suncalc';

export type Coordinates = { latitude: number; longitude: number };

type BodyPosition = { altitude: number; x: number; y: number };

export type SkyState = {
    sun: BodyPosition;
    moon: BodyPosition;
    daylight: number;
    twilight: number;
    moonIllumination: { fraction: number; waxing: boolean };
};

const radians = Math.PI / 180;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

function project(altitude: number, azimuth: number): BodyPosition {
    // East is left, west is right. Altitude sets height above the sea horizon.
    return {
        altitude,
        x: 50 - 43 * Math.sin(azimuth * radians) * Math.cos(altitude * radians),
        y: 100 - 88 * Math.sin(altitude * radians),
    };
}

export function getSkyState(date: Date, coordinates?: Coordinates): SkyState {
    let sun: BodyPosition;
    let moon: BodyPosition;

    if (coordinates) {
        const solar = getPosition(date, coordinates.latitude, coordinates.longitude);
        const lunar = getMoonPosition(date, coordinates.latitude, coordinates.longitude);
        sun = project(solar.altitude, solar.azimuth);
        moon = project(lunar.altitude, lunar.azimuth);
    } else {
        const hours = date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
        const angle = (hours - 6) * Math.PI / 12;
        const altitude = 90 * Math.sin(angle);
        sun = { altitude, x: 50 - 43 * Math.cos(angle), y: 100 - 88 * Math.sin(angle) };
        moon = { altitude: -altitude, x: 50 + 43 * Math.cos(angle), y: 100 + 88 * Math.sin(angle) };
    }

    // Twilight persists below the horizon; no sunrise event is required at the poles.
    const daylight = clamp((sun.altitude + 6) / 18);
    const twilight = clamp(1 - Math.abs(sun.altitude - 1) / 13);
    const { fraction, waxing } = getMoonIllumination(date);
    return { sun, moon, daylight, twilight, moonIllumination: { fraction, waxing } };
}

const mix = (from: number[], to: number[], amount: number) =>
    from.map((channel, index) => Math.round(channel + (to[index] - channel) * amount));

export function getSkyColors({ sun, moon, daylight, twilight, moonIllumination }: SkyState) {
    const color = (night: number[], day: number[], dusk: number[]) =>
        `rgb(${mix(mix(night, day, daylight), dusk, twilight).join(', ')})`;

    // Retain a hairline crescent at new moon as an artistic cue.
    const fraction = Math.max(0.015, moonIllumination.fraction);
    return {
        '--sun-x': `${sun.x}%`,
        '--sun-y': `${sun.y}%`,
        '--sun-visible': sun.altitude >= -1 ? '1' : '0',
        '--moon-x': `${moon.x}%`,
        '--moon-y': `${moon.y}%`,
        '--moon-visible': moon.altitude >= -1 ? '1' : '0',
        '--sky-top': color([5, 10, 29], [224, 242, 254], [96, 79, 133]),
        '--sky-horizon': color([22, 36, 66], [125, 211, 252], [255, 164, 115]),
        '--sea-horizon': color([17, 39, 62], [125, 211, 252], [184, 125, 137]),
        '--sea-bottom': color([3, 19, 37], [6, 182, 212], [42, 70, 103]),
        '--cloud-brightness': String(0.28 + daylight * 0.72),
        '--star-opacity': String((1 - daylight) * (1 - twilight)),
        '--moon-direction': moonIllumination.waxing ? '1' : '-1',
        '--moon-terminator-width': `${Math.abs(1 - 2 * fraction) * 100}%`,
        '--moon-terminator-color': fraction < 0.5 ? '#25344d' : '#e2eaf3',
        '--sun-reflection-x': `${sun.x}%`,
        '--moon-reflection-x': `${moon.x}%`,
        '--sun-reflection-opacity': String(clamp((sun.altitude + 1) / 5) * 0.65),
        '--moon-reflection-opacity': String(clamp((moon.altitude + 1) / 5) * fraction * 0.75),
    };
}
