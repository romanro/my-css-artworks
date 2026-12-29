import styles from './Sunset.module.scss';

type SunsetProps = {
    stage?: 'sky' | 'sun' | 'water';
};

export function Sunset({ stage = 'water' }: SunsetProps) {
    return (
        <div className={styles.scene}>
            {stage !== 'sky' && <div className={styles.sun} />}
            <div className={styles.clouds} />
            {stage === 'water' && (
                <>
                    <div className={styles.sea}>
                        {Array.from({ length: 38 }, (_, i) => (
                            <span key={i} style={{
                                top: 2 + i * 2 + i * i * 0.09,
                                left: 250 + Math.sin(i * 21) * (6 + i * 0.9),
                                width: (145 - i * 2.6) * (0.7 + 0.3 * Math.cos(i * 4)),
                                height: 1 + i * 0.09,
                            }} />
                        ))}
                    </div>
                    <div className={styles.cape} />
                </>
            )}
        </div>
    );
}
