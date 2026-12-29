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
                    <Sea />
                    <div className={styles.cape} />
                </>
            )}
        </div>
    );
}

function Sea() {
    return (
        <div className={styles.sea}>
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
            <span className={styles.reflection} />
        </div>
    );
}
