import Icon from '../Icon/Icon.jsx';
import { MILESTONES } from '../../data/content.js';
import styles from './About.module.css';

export default function About({ onNavigate }) {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <figure className={styles.media}>
          <img
            src="/images/about.jpg"
            alt="Mortar and pestle with fresh leaves beside an amber bottle of homeopathic globules"
            loading="lazy"
            width="640"
            height="480"
          />
        </figure>

        <div className={styles.copy}>
          <p className="eyebrow">About Dr. Iqbal R. Ansari •</p>
          <h2 id="about-title" className={styles.title}>
            A Legacy of Healing Across Generations
          </h2>
          <p className={styles.text}>
            Belonging to a family with two generations of homeopathic expertise, Dr. Iqbal R. Ansari runs a
            busy, result-oriented practice trusted by patients across India and abroad. His approach combines
            the time-tested principles of Classical Homeopathy with a compassionate, patient-centered care
            philosophy.
          </p>
          <a
            href="#about"
            className={`btn btn-outline ${styles.more}`}
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('about', '#about');
              }
            }}
          >
            Know More About Dr. Ansari
            <Icon name="arrowRight" />
          </a>
        </div>

        <ul className={styles.milestones} aria-label="Clinic milestones">
          {MILESTONES.map((m) => (
            <li key={m.title} className={styles.milestone}>
              <span className={styles.mIcon}>
                <Icon name={m.icon} size={30} strokeWidth={1.3} />
              </span>
              <span>
                <strong>{m.title}</strong>
                <span>{m.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
