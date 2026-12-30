import Icon from '../Icon/Icon.jsx';
import { STATS } from '../../data/content.js';
import styles from './Stats.module.css';

export default function Stats() {
  return (
    <section className={styles.wrap} aria-label="Clinic achievements">
      <div className="container">
        <ul className={styles.banner}>
          {STATS.map((s) => (
            <li key={s.value} className={styles.stat}>
              <Icon name={s.icon} size={34} strokeWidth={1.3} className={styles.icon} />
              <span>
                <strong className={styles.value}>{s.value}</strong>
                <span className={styles.label}>{s.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
