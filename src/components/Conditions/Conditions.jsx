import Icon from '../Icon/Icon.jsx';
import { CONDITIONS } from '../../data/content.js';
import styles from './Conditions.module.css';

export default function Conditions({ onSelect }) {
  return (
    <section id="treatments" className="section" aria-labelledby="conditions-title">
      <div className="container">
        <header className="section-head">
          <h2 id="conditions-title" className="section-title">
            Conditions We Commonly Treat
          </h2>
          <a href="#treatments" className="link-arrow">
            View All Treatments <Icon name="arrowRight" />
          </a>
        </header>

        <ul className={styles.grid}>
          {CONDITIONS.map((c) => (
            <li key={c.title}>
              <article className={styles.card}>
                <div className={styles.media} style={{ backgroundColor: c.tint }}>
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    width="320"
                    height="200"
                    onError={(e) => {
                      e.currentTarget.style.visibility = 'hidden';
                    }}
                  />
                </div>
                <div className={styles.body}>
                  <h3 className={styles.title}>{c.title}</h3>
                  <p className={styles.text}>{c.text}</p>
                  <button
                    type="button"
                    className={styles.arrow}
                    aria-label={`Enquire about ${c.title}`}
                    onClick={() => onSelect(c.title)}
                  >
                    <Icon name="arrowRight" size={14} strokeWidth={2.2} />
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
