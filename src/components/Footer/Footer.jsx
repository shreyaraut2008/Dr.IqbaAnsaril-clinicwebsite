import Icon, { LeafEmblem } from '../Icon/Icon.jsx';
import { CLINIC, QUICK_LINKS } from '../../data/content.js';
import styles from './Footer.module.css';

export default function Footer({ onNavigate, darkBottom = false }) {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <LeafEmblem size={54} />
          <p className={styles.brandText}>
            <span className={styles.brandName}>{CLINIC.name}</span>
            <span className={styles.brandTitle}>{CLINIC.title}</span>
            <span className={styles.brandTag}>{CLINIC.tagline}</span>
          </p>
        </div>

        <nav className={styles.col} aria-labelledby="footer-links">
          <h3 id="footer-links" className={styles.heading}>Quick Links</h3>
          <ul className={styles.links}>
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    if (onNavigate && l.page) {
                      e.preventDefault();
                      onNavigate(l.page, l.href);
                    }
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h3 className={styles.heading}>Get in Touch</h3>
          <address className={styles.contact}>
            <a href={CLINIC.phoneHref}>
              <Icon name="phone" size={16} /> {CLINIC.phoneDisplay}
            </a>
            <a href={`mailto:${CLINIC.email}`}>
              <Icon name="mail" size={16} /> {CLINIC.email}
            </a>
            <a href={CLINIC.mapHref} target="_blank" rel="noopener noreferrer">
              <Icon name="pin" size={16} /> {CLINIC.address}
            </a>
          </address>
        </div>

        <div className={styles.col}>
          <h3 className={styles.heading}>Clinic Timings</h3>
          <div className={styles.timings}>
            <Icon name="clock" size={26} strokeWidth={1.4} className={styles.clock} />
            <dl>
              <dt>Mon – Sat</dt>
              <dd>10:30 AM – 2:00 PM</dd>
              <dd>5:30 PM – 9:00 PM</dd>
              <dt className={styles.closed}>Sunday</dt>
              <dd>Closed</dd>
            </dl>
          </div>
        </div>
      </div>

      <div className={`${styles.bottom} ${darkBottom ? styles.bottomDark : ''}`}>
        <div className={`container ${styles.bottomInner}`}>
          <p>© {year} Dr. Iqbal R. Ansari German Homeopathy Clinic. All Rights Reserved.</p>

          <a
            href="https://www.techpotentia.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.madeBy}
            aria-label="Made by Tech Potentia (opens in a new tab)"
          >
            <span>Made by</span>
            <span className={styles.tpBadge}>
              <img
                src="/images/tech-potentia-logo.jpg"
                alt="Tech Potentia"
                className={styles.tpLogo}
              />
            </span>
          </a>

          <ul className={styles.legal}>
            <li>
              <a href="#privacy">Privacy Policy</a>
            </li>
            <li>
              <a href="#terms">Terms &amp; Conditions</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
