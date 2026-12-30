import Icon from '../Icon/Icon.jsx';
import MagneticButton from '../MagneticButton/MagneticButton.jsx';
import styles from './Hero.module.css';

const HIGHLIGHTS = [
  { icon: 'award', lines: ['17+ Years of', 'Healing Experience'] },
  { icon: 'users', lines: ['Trusted by', 'Thousands of Patients'] },
  { icon: 'leaf', lines: ['Safe, Natural &', 'Long-Lasting Care'] },
];

export default function Hero({ onBook }) {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.mediaWrap} aria-hidden="true">
        <img
          src="/images/hero-dr-ansari.jpg"
          alt="Dr. Iqbal R. Ansari, Classical Homeopath in his clinic"
          className={styles.photo}
        />
        <div className={styles.scrim} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <p className="eyebrow">
            Classical Homeopathy <span className={styles.dot}>•</span> Since 2007
          </p>
          <h1 id="hero-title" className={styles.title}>
            Natural Healing with German Homeopathy
          </h1>
          <p className={styles.lead}>
            Dr. Iqbal R. Ansari is a renowned Classical Homeopath with 17+ years of clinical experience,
            offering safe, gentle and long-lasting treatment for a wide range of acute and chronic
            conditions.
          </p>

          <div className={styles.actions}>
            <MagneticButton type="button" className="btn btn-primary" onClick={() => onBook()}>
              <Icon name="calendar" />
              Book a Consultation
            </MagneticButton>
            <a href="#treatments" className="btn btn-outline">
              Our Treatments
              <Icon name="arrowRight" />
            </a>
          </div>

          <ul className={styles.highlights}>
            {HIGHLIGHTS.map((h) => (
              <li key={h.icon} className={styles.highlight}>
                <Icon name={h.icon} size={26} strokeWidth={1.4} className={styles.hlIcon} />
                <span>
                  {h.lines[0]}
                  <br />
                  {h.lines[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
