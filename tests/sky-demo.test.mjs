import assert from 'node:assert/strict';
import { test } from 'node:test';
import { advanceDemoDate, changeDemoDay, changeDemoTime, formatDemoDay, formatDemoTime } from '../src/artwork-components/Seasun/utils/demo-time.ts';

test('local calendar editing preserves the chosen time without UTC conversion', () => {
    const date = new Date(2026, 11, 4, 23, 45, 20);
    const next = changeDemoDay(date, '2026-06-29');
    assert.equal(formatDemoDay(next), '2026-06-29');
    assert.equal(formatDemoTime(next), '23:45');
    assert.equal(formatDemoDay(date), '2026-12-04');
});

test('manual time editing selects exact local minutes and clears seconds', () => {
    const next = changeDemoTime(new Date(2026, 5, 29, 12, 0, 30), 6 * 60 + 15);
    assert.equal(formatDemoTime(next), '06:15');
    assert.equal(next.getSeconds(), 0);
});

test('playback advances twelve hours in thirty seconds and loops in sixty', () => {
    const start = new Date(2026, 5, 29, 6, 0);
    assert.equal(formatDemoTime(advanceDemoDate(start, 30000)), '18:00');
    assert.equal(formatDemoTime(advanceDemoDate(start, 60000)), '06:00');
    assert.equal(formatDemoDay(advanceDemoDate(start, 60000)), '2026-06-29');
    assert.equal(formatDemoTime(advanceDemoDate(start, 45000)), '00:00');
});

test('invalid or partially typed input leaves the selected date intact', () => {
    const start = new Date(2026, 5, 29, 12, 0);
    for (const input of ['', '2026-02-30', 'not-a-date']) {
        assert.equal(changeDemoDay(start, input).getTime(), start.getTime());
    }
    for (const minutes of [NaN, -1, 1440]) {
        assert.equal(changeDemoTime(start, minutes).getTime(), start.getTime());
    }
});
