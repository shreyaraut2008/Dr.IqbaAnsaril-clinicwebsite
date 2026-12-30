import Icon from '../Icon/Icon.jsx';
import { CLINIC } from '../../data/content.js';
import styles from './TopBar.module.css';

export default function TopBar() {
  return (
    <div className={styles.bar} role="region" aria-label="Clinic contact information">
      <div className={`container ${styles.inner}`}>
        <address className={styles.item}>
          <Icon name="pin" size={16} />
          <span className={styles.address}>{CLINIC.address}</span>
        </address>
        <span className={styles.divider} aria-hidden="true" />
        <p className={`${styles.item} ${styles.hours}`}>
          <Icon name="clock" size={16} />
          <span>
            Clinic Hours: Mon – Sat: 10:30 AM – 2:00 PM <span className={styles.sep}>|</span> 5:30 PM – 9:00 PM
          </span>
        </p>
        <span className={styles.divider} aria-hidden="true" />
        <a className={`${styles.item} ${styles.phone}`} href={CLINIC.phoneHref}>
          <Icon name="phone" size={16} />
          <span>{CLINIC.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
