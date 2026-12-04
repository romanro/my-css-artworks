'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { advanceDemoDate, changeDemoDay, changeDemoTime, formatDemoDay, formatDemoTime } from '../utils/demo-time';
import styles from './SkyDemo.module.scss';

type SkyDemoProps = {
    date: Date;
    illumination: number;
    onChange: (date: Date) => void;
    onExit: () => void;
};

const presets = [
    { label: 'Dawn', minutes: 6 * 60 },
    { label: 'Day', minutes: 12 * 60 },
    { label: 'Dusk', minutes: 18 * 60 },
    { label: 'Night', minutes: 21 * 60 },
];

export function SkyDemo({ date, illumination, onChange, onExit }: SkyDemoProps) {
    const [playback, setPlayback] = useState<{ date: Date; startedAt: number } | null>(null);
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        if (!playback) return;
        const timer = window.setInterval(() => {
            onChange(advanceDemoDate(playback.date, performance.now() - playback.startedAt));
        }, 50);
        return () => window.clearInterval(timer);
    }, [playback, onChange]);

    const selectDate = (next: Date) => {
        setPlayback(null);
        onChange(next);
    };
    const minutes = date.getHours() * 60 + date.getMinutes();

    return createPortal(
        <section className={styles.panel} aria-label='Sky demo'>
            <div className={styles.heading}>
                <h2>Sky demo</h2>
                <span>{formatDemoTime(date)} · Moon {Math.round(illumination * 100)}%</span>
                <button type='button' aria-expanded={!collapsed} aria-controls='sky-demo-controls' onClick={() => setCollapsed(!collapsed)}>
                    {collapsed ? 'Show' : 'Hide'}
                </button>
            </div>
            <div id='sky-demo-controls' hidden={collapsed}>
                <p>Preview sky · sunrise 06:00, sunset 18:00</p>
                <div className={styles.fields}>
                    <label>
                        Date
                        <input type='date' value={formatDemoDay(date)} onChange={event => selectDate(changeDemoDay(date, event.target.value))} />
                    </label>
                    <label>
                        Time
                        <input type='time' value={formatDemoTime(date)} step={60} onChange={event => {
                            if (!event.target.value) return;
                            const [hours, nextMinutes] = event.target.value.split(':').map(Number);
                            selectDate(changeDemoTime(date, hours * 60 + nextMinutes));
                        }} />
                    </label>
                </div>
                <input
                    className={styles.slider}
                    type='range'
                    min={0}
                    max={1439}
                    step={1}
                    value={minutes}
                    aria-label='Time of day'
                    aria-valuetext={formatDemoTime(date)}
                    onChange={event => selectDate(changeDemoTime(date, Number(event.target.value)))}
                />
                <div className={styles.presets}>
                    {presets.map(preset => (
                        <button key={preset.label} type='button' onClick={() => selectDate(changeDemoTime(date, preset.minutes))}>
                            {preset.label}
                        </button>
                    ))}
                </div>
                <div className={styles.actions}>
                    <button
                        className={styles.play}
                        type='button'
                        aria-pressed={playback !== null}
                        onClick={() => setPlayback(playback ? null : { date: new Date(date), startedAt: performance.now() })}>
                        {playback ? 'Pause' : 'Play · 24h in 60s'}
                    </button>
                    <button type='button' onClick={onExit}>Real time</button>
                </div>
            </div>
        </section>,
        document.body,
    );
}
