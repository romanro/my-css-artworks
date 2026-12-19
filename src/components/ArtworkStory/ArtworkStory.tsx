import Link from 'next/link';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon/Icon';
import styles from './ArtworkStory.module.scss';

type StoryStep = {
    title: string;
    text: string;
    drawing: ReactNode;
};

export type Story = {
    intro: string;
    size: number;
    steps: readonly StoryStep[];
};

function Drawing({ size, label, children }: { size: number; label: string; children: ReactNode }) {
    const frame = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = frame.current;
        if (!element) return;
        // Preserve the original drawing coordinates at every viewport size.
        const observer = new ResizeObserver(([entry]) => {
            element.style.setProperty('--scale', String(entry.contentRect.width / size));
        });
        observer.observe(element);
        return () => observer.disconnect();
    }, [size]);

    return (
        <div className={styles.frame} ref={frame} role='img' aria-label={label}>
            <div className={styles.canvas} style={{ width: size, height: size }}>{children}</div>
        </div>
    );
}

export function ArtworkStory({ name, story }: { name: string; story: Story }) {
    const { steps, size, intro } = story;
    const last = steps.length - 1;
    const showcase = useRef<HTMLDialogElement>(null);
    const [showing, setShowing] = useState(false);
    const [index, setIndex] = useState(last);
    const [playing, setPlaying] = useState(false);
    const [started, setStarted] = useState(false);
    const note = steps[index];

    useEffect(() => {
        if (!playing) return;
        const timer = window.setTimeout(() => {
            setIndex(index + 1);
            if (index + 1 === last) setPlaying(false);
        }, 3500);
        return () => window.clearTimeout(timer);
    }, [index, playing, last]);

    function seek(position: number) {
        setPlaying(false);
        setStarted(true);
        setIndex(position);
    }

    function openShowcase() {
        setPlaying(false);
        setShowing(true);
        showcase.current?.showModal();
    }

    function togglePlayback() {
        if (index === last) setIndex(0);
        setStarted(true);
        setPlaying(!playing);
    }

    const action = playing ? 'Pause' : !started ? 'Watch how I made it' : index === last ? 'Play again' : 'Continue';

    return (
        <div className={styles.page} data-page-scroll>
            <div className={styles.story}>
                <div className={styles.preview}>
                    <Drawing size={size} label={`${name} — ${note.title}`}>{note.drawing}</Drawing>
                    <button className={styles.viewButton} onClick={openShowcase} aria-haspopup='dialog'>
                        <span aria-hidden='true'><Icon name='fullscreen' /></span>
                        Showcase
                    </button>
                </div>
                <dialog
                    className={styles.showcase}
                    ref={showcase}
                    aria-label={`${name} showcase`}
                    onClose={() => setShowing(false)}
                >
                    {showing && <Drawing size={size} label={name}>{steps[last].drawing}</Drawing>}
                    <button className={styles.viewButton} onClick={() => showcase.current?.close()}>
                        <span aria-hidden='true'><Icon name='close' /></span>
                        Close
                    </button>
                </dialog>
                <article className={styles.panel}>
                    <small>HTML &amp; CSS &nbsp; / &nbsp; Illustration</small>
                    <h1>{name}</h1>
                    <p>{intro}</p>
                    <section className={styles.note} aria-live='polite' aria-atomic='true'>
                        {last > 0 && <small>Step {index + 1} / {steps.length}</small>}
                        <h2>{note.title}</h2>
                        <p>{note.text}</p>
                    </section>
                    {last > 0 && (
                        <>
                            <div className={styles.controls}>
                                <button aria-label='Previous stage' disabled={!index} onClick={() => seek(index - 1)}>
                                    <Icon name='chevron_left' />
                                </button>
                                <input
                                    type='range'
                                    min={1}
                                    max={steps.length}
                                    value={index + 1}
                                    aria-label='Creation stage'
                                    aria-valuetext={note.title}
                                    onChange={event => seek(event.target.valueAsNumber - 1)}
                                />
                                <button aria-label='Next stage' disabled={index === last} onClick={() => seek(index + 1)}>
                                    <Icon name='chevron_right' />
                                </button>
                            </div>
                            <button className={styles.play} onClick={togglePlayback}>
                                <span aria-hidden='true'><Icon name={playing ? 'pause' : 'play_arrow'} /></span>
                                {action}
                            </button>
                        </>
                    )}
                    <Link href='/artworks'>← All artworks</Link>
                </article>
            </div>
        </div>
    );
}
