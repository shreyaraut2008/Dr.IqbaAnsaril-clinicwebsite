import Icon from '../Icon/Icon.jsx';
import MagneticButton from '../MagneticButton/MagneticButton.jsx';
import { CLINIC } from '../../data/content.js';
import styles from './CtaBanner.module.css';

export default function CtaBanner({ onBook, variant = 'default' }) {
  return (
    <section className={styles.banner} aria-labelledby="cta-title">
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 id="cta-title" className={styles.title}>
            Book Your Consultation Today
          </h2>
          <p className={styles.text}>Experience safe, natural and permanent healing with German Homeopathy.</p>
        </div>
        <div className={styles.actions}>
          <MagneticButton type="button" className="btn btn-light" onClick={() => onBook()}>
            <Icon name="calendar" />
            Book a Consultation
            {variant === 'single' && <Icon name="arrowRight" size={16} />}
          </MagneticButton>
          {variant !== 'single' && (
            <a href={CLINIC.phoneHref} className="btn btn-ghost-light">
              <Icon name="phone" />
              {CLINIC.phoneDisplay}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
