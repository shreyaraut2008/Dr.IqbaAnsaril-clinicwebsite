import Icon from '../Icon/Icon.jsx';
import styles from './Community.module.css';

function VirusMotif({ className }) {
  const spikes = Array.from({ length: 12 }, (_, i) => (i * 360) / 12);
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <circle cx="60" cy="60" r="28" />
        {spikes.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 60 60)`}>
            <path d="M60 32V16" />
            <circle cx="60" cy="13" r="4" fill="currentColor" />
          </g>
        ))}
        <circle cx="52" cy="54" r="4" fill="currentColor" />
        <circle cx="68" cy="66" r="5" fill="currentColor" />
        <circle cx="64" cy="48" r="3" fill="currentColor" />
      </g>
    </svg>
  );
}

export default function Community() {
  return (
    <section className={styles.wrap} aria-labelledby="community-title">
      <div className="container">
        <article className={styles.card}>
          <div className={styles.media} aria-hidden="true" />
          <div className={styles.body}>
            <Icon name="shield" size={40} strokeWidth={1.5} className={styles.shield} />
            <div>
              <h2 id="community-title" className={styles.title}>
                Community Service During COVID-19
              </h2>
              <p className={styles.text}>
                During the COVID-19 pandemic, Dr. Ansari and his team distributed over 1 million bottles of
                Bryonia Alba 200, a reputed homeopathic preventive remedy, across Mira Bhyandar, Mumbai and
                worldwide — a testament to his dedication to public health.
              </p>
            </div>
          </div>
          <VirusMotif className={styles.virusLg} />
          <VirusMotif className={styles.virusSm} />
        </article>
      </div>
    </section>
  );
}
