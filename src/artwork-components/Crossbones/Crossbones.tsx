import styles from './Crossbones.module.scss';
import { cnames } from '@/utils/cnames';

const skulls = ['sketch', 'face', 'grin', 'shaded', 'gold'] as const;
export const stages = [...skulls, 'finished'] as const;
export type Stage = typeof stages[number];

const Skull = ({ stage, visible }: { stage: Stage; visible: boolean }) => {
    return (
        <div className={styles.head} data-stage={stage} data-visible={visible}>
            <div className={stage === 'sketch' ? styles.sketch : styles.dead_head}>
                <div className={styles.forehead}>
                    <div className={cnames([styles.brow, styles.left])} />
                    <div className={cnames([styles.brow, styles.right])} />
                    <div className={styles.central} />
                </div>
                <div className={styles.eyes}>
                    <div className={cnames([styles.eye, styles.left])} />
                    <div className={cnames([styles.eye, styles.right])} />
                </div>

                <div className={styles.nose}></div>
                <div className={styles.jaws}>
                    {stage !== 'sketch' && stage !== 'face' && (
                        <>
                            <div className={styles.top} />
                            <div className={styles.mouth}>
                                <ul className={cnames([styles.tooth, styles.ttop])}>
                                    <li className={styles.wisdom} />
                                    <li className={styles.cuspid} />
                                    <li className={styles.lincisor} />
                                    <li className={stage === 'gold' ? cnames([styles.cincisor, styles.gold]) : styles.cincisor} />
                                    <li className={styles.cincisor} />
                                    <li className={styles.lincisor} />
                                    <li className={styles.cuspid} />
                                    <li className={styles.wisdom} />
                                </ul>
                                <ul className={cnames([styles.tooth, styles.tbottom])}>
                                    <li className={styles.wisdom} />
                                    <li className={styles.cuspid} />
                                    <li className={styles.lincisor} />
                                    <li className={styles.cincisor} />
                                    <li className={styles.cincisor} />
                                    <li className={styles.lincisor} />
                                    <li className={styles.cuspid} />
                                    <li className={styles.wisdom} />
                                </ul>
                            </div>
                            <div className={styles.bottom} />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export const Crossbones = ({ stage = 'finished' }: { stage?: Stage }) => {
    const skull = stage === 'finished' ? 'gold' : stage;

    return (
        <div className={styles.crossbones_background} data-glint={stage === 'finished'}>
            {skulls.map(name => <Skull key={name} stage={name} visible={skull === name} />)}
            <div className={cnames([styles.bone, styles.one])}>
                <div className={cnames([styles.bone_roll, styles.tl])} />
                <div className={cnames([styles.bone_roll, styles.bl])} />
                <div className={cnames([styles.bone_roll, styles.tr])} />
                <div className={cnames([styles.bone_roll, styles.br])} />
            </div>
            <div className={cnames([styles.bone, styles.two])}>
                <div className={cnames([styles.bone_roll, styles.tl])} />
                <div className={cnames([styles.bone_roll, styles.bl])} />
                <div className={cnames([styles.bone_roll, styles.tr])} />
                <div className={cnames([styles.bone_roll, styles.br])} />
            </div>
        </div>
    );
};
