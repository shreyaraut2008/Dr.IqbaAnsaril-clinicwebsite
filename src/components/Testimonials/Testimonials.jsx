import Icon, { GoogleLogo, Stars } from '../Icon/Icon.jsx';
import { REVIEWS } from '../../data/content.js';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section} aria-labelledby="testimonials-title">
      <div className="container">
        <header className="section-head">
          <h2 id="testimonials-title" className={`section-title ${styles.title}`}>
            What Our Patients Say
          </h2>
          <a
            href="https://www.google.com/search?q=Dr+Iqbal+Ansari+German+Homeopathy+Clinic+reviews"
            className="link-arrow"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read More Reviews <Icon name="arrowRight" />
          </a>
        </header>

        <div className={styles.layout}>
          <div className={styles.summary}>
            <p className={styles.google}>
              <GoogleLogo size={24} /> Google Reviews
            </p>
            <p className={styles.score}>
              4.9<span>/5</span>
            </p>
            <Stars size={18} />
            <p className={styles.count}>122+ Reviews</p>
          </div>

          <ul className={styles.cards}>
            {REVIEWS.map((r) => (
              <li key={r.name}>
                <figure className={styles.card}>
                  <figcaption className={styles.meta}>
                    <span className={styles.avatar} style={{ backgroundColor: r.color }} aria-hidden="true">
                      {r.initial}
                    </span>
                    <span className={styles.who}>
                      <strong>{r.name}</strong>
                      <span className={styles.ratingRow}>
                        <Stars count={r.rating} size={13} />
                        <time className={styles.date}>{r.date}</time>
                      </span>
                    </span>
                  </figcaption>
                  <blockquote className={styles.quote}>
                    <p>{r.quote}</p>
                  </blockquote>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
