import styles from './Skeleton.module.css';

export function BlogGridSkeleton({ count = 9 }) {
  return (
    <ul className={styles.grid} aria-busy="true" aria-label="Loading articles">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className={styles.card}>
          <div className={`${styles.shimmer} ${styles.thumb}`} />
          <div className={styles.body}>
            <div className={`${styles.shimmer} ${styles.lineLg}`} />
            <div className={`${styles.shimmer} ${styles.lineMd}`} />
            <div className={styles.foot}>
              <div className={`${styles.shimmer} ${styles.meta}`} />
              <div className={`${styles.shimmer} ${styles.btn}`} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
