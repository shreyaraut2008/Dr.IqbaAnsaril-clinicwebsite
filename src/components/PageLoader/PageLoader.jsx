import { useEffect, useState } from 'react';
import styles from './PageLoader.module.css';

export default function PageLoader() {
  const [phase, setPhase] = useState('visible'); // visible | exiting | done

  useEffect(() => {
    const exitTimer = setTimeout(() => setPhase('exiting'), 550);
    const doneTimer = setTimeout(() => setPhase('done'), 980);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`${styles.overlay} ${phase === 'exiting' ? styles.exiting : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Dr. Iqbal R. Ansari German Homeopathy Clinic"
    >
      <div className={styles.inner}>
        <div className={styles.logoWrap}>
          <span className={styles.ring} aria-hidden="true" />
          <img
            src="/images/iqbal-clinic-logo.png"
            alt=""
            className={styles.logo}
            width="68"
            height="68"
          />
        </div>
        <p className={styles.label}>German Homeopathy Clinic</p>
        <div className={styles.track} aria-hidden="true">
          <span className={styles.bar} />
        </div>
      </div>
    </div>
  );
}
