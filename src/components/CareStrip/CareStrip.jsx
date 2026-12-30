import Icon from '../Icon/Icon.jsx';
import { CARE_ITEMS } from '../../data/content.js';
import styles from './CareStrip.module.css';

export default function CareStrip() {
  return (
    <section className={styles.strip} aria-labelledby="care-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="care-title" className={styles.label}>
          Areas of <br className={styles.br} />
          Specialised Care
        </h2>
        <ul className={styles.list}>
          {CARE_ITEMS.map((item) => (
            <li key={item.icon} className={styles.item}>
              <a href="#treatments" className={styles.link}>
                <Icon name={item.icon} size={30} strokeWidth={1.3} className={styles.icon} />
                <span>
                  {item.lines[0]}
                  <br />
                  {item.lines[1]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
