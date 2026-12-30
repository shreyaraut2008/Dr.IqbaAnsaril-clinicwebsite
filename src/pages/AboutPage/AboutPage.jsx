import Icon from '../../components/Icon/Icon.jsx';
import CtaBanner from '../../components/CtaBanner/CtaBanner.jsx';
import { ABOUT_STATS, EXPERTISE_ITEMS } from '../../data/content.js';
import styles from './AboutPage.module.css';

function LeafAccent({ className }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M98 18C74 26 56 44 48 70c26-8 44-26 50-52Z" opacity="0.5" />
        <path d="M44 74C38 56 26 44 10 38c6 18 18 30 34 36Z" opacity="0.4" />
        <path d="M52 78c18 4 36 0 50-12-18-6-36-2-50 12Z" opacity="0.35" />
      </g>
      <path
        d="M46 108c0-20 4-42 18-64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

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

export default function AboutPage({ onNavigate, onBook }) {
  return (
    <div className={styles.page}>
      {/* 2. Hero / Breadcrumb Section */}
      <section className={styles.hero} aria-labelledby="about-page-title">
        <div className={styles.heroMedia} aria-hidden="true" />
        <div className={styles.heroScrim} aria-hidden="true" />

        <div className={`container ${styles.heroInner}`}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <a
              href="#home"
              className={styles.crumbLink}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', '#home');
              }}
            >
              <Icon name="home" size={14} strokeWidth={1.8} />
              <span>Home</span>
            </a>
            <Icon name="chevronRight" size={13} strokeWidth={2} className={styles.crumbSep} />
            <span aria-current="page" className={styles.crumbCurrent}>
              About
            </span>
          </nav>

          <h1 id="about-page-title" className={styles.heroTitle}>
            About
            <span className={styles.heroTitleGold}>Dr. Iqbal R. Ansari</span>
          </h1>
          <p className={styles.heroLead}>
            A renowned Classical Homeopath with 17+ years of experience in holistic and individualised care.
          </p>
        </div>
      </section>

      {/* 3. Meet the Doctor Section */}
      <section className={styles.meet} aria-labelledby="meet-title">
        <div className={`container ${styles.meetGrid}`}>
          <div className={styles.meetCopy}>
            <p className={styles.eyebrow}>Meet the Doctor</p>
            <h2 id="meet-title" className={styles.meetTitle}>
              Dr. Iqbal R. Ansari
            </h2>
            <p className={styles.bio}>
              Dr. Iqbal R. Ansari is a renowned Classical Homeopath dedicated to serving humanity with
              compassion, deep clinical understanding, and the integration of modern technology in holistic
              healing.
            </p>
            <p className={styles.bio}>
              With over 17 years of successful clinical experience, he has helped thousands of patients across
              Mira Bhayandar, Mumbai, and beyond achieve long-lasting health and wellness through the power of
              German Homeopathy.
            </p>
          </div>

          <div className={styles.portraitWrap}>
            <div className={styles.portraitAura} aria-hidden="true" />
            <figure className={styles.portraitFrame}>
              <img
                src="/images/dr-iqbal-ansari.jpg"
                alt="Dr. Iqbal R. Ansari, Classical Homeopath"
                width="680"
                height="1020"
                className={styles.portraitImg}
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 4. A Legacy of Healing Across Generations Box */}
      <section className={styles.band} aria-labelledby="legacy-title">
        <div className="container">
          <article className={styles.legacyCard}>
            <div className={styles.legacyLeft}>
              <h2 id="legacy-title" className={styles.legacyTitle}>
                A Legacy of Healing Across Generations
              </h2>
              <span className={styles.goldBar} aria-hidden="true" />
            </div>

            <div className={styles.legacyDivider} aria-hidden="true" />

            <div className={styles.legacyRight}>
              <span className={styles.legacyIcon} aria-hidden="true">
                <Icon name="users" size={44} strokeWidth={1.35} />
              </span>
              <div>
                <h3 className={styles.legacySub}>Two Generations of Homeopathic Expertise</h3>
                <p className={styles.legacyText}>
                  Belonging to a family with two generations of homeopathic expertise, Dr. Ansari runs a busy,
                  result-oriented practice trusted by patients across India and abroad.
                </p>
              </div>
            </div>

            <LeafAccent className={styles.legacyLeaf} />
          </article>
        </div>
      </section>

      {/* 5. Community Service During COVID-19 */}
      <section className={styles.band} aria-labelledby="about-covid-title">
        <div className="container">
          <article className={styles.covidCard}>
            <div className={styles.covidMedia} aria-hidden="true">
              <img src="/images/covid.jpg" alt="" loading="lazy" />
            </div>

            <div className={styles.covidBody}>
              <p className={styles.eyebrowPlain}>Public Health Contribution</p>
              <h2 id="about-covid-title" className={styles.covidTitle}>
                Community Service During COVID-19
              </h2>
              <p className={styles.covidText}>
                During the COVID-19 pandemic, Dr. Ansari and his team distributed over 1 million bottles of
                Bryonia Alba 200, a reputed homeopathic preventive remedy, across Mira Bhyandar, Mumbai and
                worldwide — a testament to his dedication to public health.
              </p>
            </div>

            <VirusMotif className={styles.virusLg} />
            <VirusMotif className={styles.virusSm} />
          </article>
        </div>
      </section>

      {/* 6. Stats Banner */}
      <section className={styles.statsBand} aria-label="Clinic milestones and reach">
        <div className="container">
          <ul className={styles.statsBar}>
            {ABOUT_STATS.map((stat) => (
              <li key={stat.value} className={styles.statItem}>
                <Icon name={stat.icon} size={34} strokeWidth={1.35} className={styles.statIcon} />
                <span>
                  <strong className={styles.statValue}>{stat.value}</strong>
                  <span className={styles.statLabel}>{stat.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Areas of Expertise */}
      <section className={styles.expertise} aria-labelledby="expertise-title">
        <div className="container">
          <p className={styles.eyebrow}>Areas of Expertise</p>
          <h2 id="expertise-title" className={styles.expertiseTitle}>
            Comprehensive Care with German Homeopathy
          </h2>
          <p className={styles.expertiseLead}>
            With a patient-centered approach and deep clinical understanding, Dr. Ansari has successfully
            treated uncountable cases of:
          </p>

          <ul className={styles.chips}>
            {EXPERTISE_ITEMS.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  className={styles.chip}
                  onClick={() => onBook(item.concern)}
                >
                  <Icon name={item.icon} size={24} strokeWidth={1.5} className={styles.chipIcon} />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Pre-Footer CTA Banner */}
      <CtaBanner onBook={onBook} variant="single" />
    </div>
  );
}
