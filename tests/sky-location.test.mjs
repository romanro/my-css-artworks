import assert from 'node:assert/strict';
import { test } from 'node:test';
import { requestCoordinates } from '../src/artwork-components/Seasun/utils/location.ts';

const storage = () => {
    const values = new Map();
    return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
};

test('unsupported geolocation uses clock fallback', async () => {
    assert.equal(await requestCoordinates({}), undefined);
});

test('location success returns only coordinates and requests low accuracy with a timeout', async () => {
    const result = await requestCoordinates({
        storage: storage(),
        geolocation: { getCurrentPosition(success, _failure, options) {
            assert.equal(options.enableHighAccuracy, false);
            assert.equal(options.timeout, 8000);
            success({ coords: { latitude: 32.1, longitude: 34.8, accuracy: 100 } });
        } },
    });
    assert.deepEqual(result, { latitude: 32.1, longitude: 34.8 });
});

test('denial or timeout falls back without repeating a session prompt', async () => {
    let requests = 0;
    const environment = {
        storage: storage(),
        geolocation: { getCurrentPosition(_success, failure) {
            requests++;
            failure({ code: 1 });
        } },
    };
    assert.equal(await requestCoordinates(environment), undefined);
    assert.equal(await requestCoordinates(environment), undefined);
    assert.equal(requests, 1);
});

test('previously granted location can be recovered after reload', async () => {
    const session = storage();
    let requests = 0;
    const environment = {
        storage: session,
        permissions: { query: async () => ({ state: 'granted' }) },
        geolocation: { getCurrentPosition(success) {
            requests++;
            success({ coords: { latitude: 0, longitude: 0 } });
        } },
    };
    await requestCoordinates(environment);
    assert.deepEqual(await requestCoordinates(environment), { latitude: 0, longitude: 0 });
    assert.equal(requests, 2);
});

test('restricted storage does not prevent a location attempt', async () => {
    const result = await requestCoordinates({
        storage: { getItem() { throw Error('blocked'); }, setItem() { throw Error('blocked'); } },
        geolocation: { getCurrentPosition(success) {
            success({ coords: { latitude: 1, longitude: 2 } });
        } },
    });
    assert.deepEqual(result, { latitude: 1, longitude: 2 });
});
