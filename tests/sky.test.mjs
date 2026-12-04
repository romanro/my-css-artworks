import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getSkyState } from '../src/artwork-components/Seasun/utils/sky.ts';

const localDate = (hour, minute = 0, second = 0) => new Date(2026, 5, 21, hour, minute, second);

test('clock fallback has sun at noon and moon at midnight', () => {
    const noon = getSkyState(localDate(12));
    const midnight = getSkyState(localDate(0));
    assert.ok(noon.sun.altitude > 80);
    assert.ok(noon.moon.altitude < 0);
    assert.ok(midnight.sun.altitude < 0);
    assert.ok(midnight.moon.altitude > 80);
    assert.equal(noon.daylight, 1);
    assert.equal(midnight.daylight, 0);
});

test('clock fallback rises on the left at 06:00 and sets on the right at 18:00', () => {
    const rise = getSkyState(localDate(6));
    const set = getSkyState(localDate(18));
    assert.ok(Math.abs(rise.sun.altitude) < 0.001);
    assert.ok(Math.abs(set.sun.altitude) < 0.001);
    assert.ok(rise.sun.x < 15);
    assert.ok(set.sun.x > 85);
    assert.ok(rise.twilight > 0.5);
});

test('clock fallback moves continuously through midnight', () => {
    const before = getSkyState(localDate(23, 59, 59));
    const after = getSkyState(localDate(0));
    assert.ok(Math.abs(before.moon.x - after.moon.x) < 0.01);
    assert.ok(Math.abs(before.moon.y - after.moon.y) < 0.01);
});

test('real coordinates use the instant, longitude and season', () => {
    const date = new Date('2026-03-20T12:00:00Z');
    assert.ok(getSkyState(date, { latitude: 0, longitude: 0 }).sun.altitude > 85);
    assert.ok(getSkyState(date, { latitude: 0, longitude: 180 }).sun.altitude < -85);
    const sydney = { latitude: -33.87, longitude: 151.21 };
    const summer = getSkyState(new Date('2026-12-21T02:00:00Z'), sydney);
    const winter = getSkyState(new Date('2026-06-21T02:00:00Z'), sydney);
    assert.ok(summer.sun.altitude > winter.sun.altitude + 30);
});

test('polar day and night produce finite positions without sunrise assumptions', () => {
    const pole = { latitude: 89, longitude: 0 };
    for (const hour of [0, 6, 12, 18]) {
        const summer = getSkyState(new Date(`2026-06-21T${String(hour).padStart(2, '0')}:00:00Z`), pole);
        const winter = getSkyState(new Date(`2026-12-21T${String(hour).padStart(2, '0')}:00:00Z`), pole);
        assert.ok(summer.sun.altitude > 0);
        assert.ok(winter.sun.altitude < 0);
        for (const sky of [summer, winter]) {
            for (const body of [sky.sun, sky.moon]) {
                assert.ok(Number.isFinite(body.x) && Number.isFinite(body.y));
                assert.ok(body.x >= 0 && body.x <= 100);
            }
        }
    }
});

test('moon follows its own ephemeris rather than opposing the sun', () => {
    const coordinates = { latitude: 51.5, longitude: 0 };
    const newMoon = getSkyState(new Date('2026-06-15T12:00:00Z'), coordinates);
    assert.ok(newMoon.sun.altitude > 0);
    assert.ok(newMoon.moon.altitude > 0);
});

test('moon illumination follows the lunar calendar in both location modes', () => {
    const full = new Date('2026-06-29T23:56:00Z');
    const fresh = new Date('2026-06-15T02:54:00Z');
    for (const coordinates of [undefined, { latitude: 32.1, longitude: 34.8 }]) {
        assert.ok(getSkyState(full, coordinates).moonIllumination.fraction > 0.99);
        assert.ok(getSkyState(fresh, coordinates).moonIllumination.fraction < 0.01);
    }
});

test('moon distinguishes waxing and waning crescents', () => {
    const waxing = getSkyState(new Date('2026-06-18T12:00:00Z')).moonIllumination;
    const waning = getSkyState(new Date('2026-06-12T12:00:00Z')).moonIllumination;
    assert.equal(waxing.waxing, true);
    assert.equal(waning.waxing, false);
    assert.ok(waxing.fraction < 0.5 && waning.fraction < 0.5);
});

test('sea reflections disappear when their light source is below the horizon', async () => {
    const { getSkyColors } = await import('../src/artwork-components/Seasun/utils/sky.ts');
    const noon = getSkyColors(getSkyState(localDate(12)));
    const midnight = getSkyColors(getSkyState(localDate(0)));
    assert.ok(Number(noon['--sun-reflection-opacity']) > 0);
    assert.equal(Number(midnight['--sun-reflection-opacity']), 0);
    assert.equal(Number(noon['--moon-reflection-opacity']), 0);
    assert.ok(Number(midnight['--moon-reflection-opacity']) > 0);
});

test('full moon casts a brighter sea reflection than a new moon', async () => {
    const { getSkyColors } = await import('../src/artwork-components/Seasun/utils/sky.ts');
    const full = getSkyColors(getSkyState(new Date(2026, 5, 30, 0)));
    const fresh = getSkyColors(getSkyState(new Date(2026, 5, 15, 0)));
    assert.ok(Number(full['--moon-reflection-opacity']) > Number(fresh['--moon-reflection-opacity']) * 10);
});


test('sky stylesheet variables carry body positions and horizon visibility', async () => {
    const { getSkyColors } = await import('../src/artwork-components/Seasun/utils/sky.ts');
    const colors = getSkyColors(getSkyState(new Date(2026, 5, 1, 12)));
    assert.equal(colors['--sun-x'], '50%');
    assert.equal(colors['--sun-visible'], '1');
    assert.equal(colors['--moon-visible'], '0');
    assert.equal(colors['--moon-x'], colors['--moon-reflection-x']);
});
