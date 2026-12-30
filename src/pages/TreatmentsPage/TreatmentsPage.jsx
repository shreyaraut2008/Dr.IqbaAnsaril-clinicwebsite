import { useEffect, useState } from 'react';
import Icon from '../../components/Icon/Icon.jsx';
import { TREATMENTS_LIST, TRUST_HIGHLIGHTS } from '../../data/treatments.js';
import styles from './TreatmentsPage.module.css';

function LeafBranch({ className }) {
  return (
    <svg viewBox="0 0 180 120" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M12 108C40 72 86 38 158 18c-22 38-64 68-126 90Z" opacity="0.55" />
        <path d="M46 74C38 50 42 26 62 12c10 22 6 46-16 62Z" opacity="0.65" />
        <path d="M84 56c18-10 40-10 60-2-18 14-40 16-60 2Z" opacity="0.5" />
        <path d="M58 88c24-2 48 4 68 20-26 6-50 0-68-20Z" opacity="0.45" />
      </g>
      <path
        d="M12 108C52 72 100 42 158 18"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function TreatmentsPage({ onNavigate, onBook }) {
  const [activeTreatment, setActiveTreatment] = useState(null);

  useEffect(() => {
    if (!activeTreatment) return undefined;
    document.body.classList.add('no-scroll');
    const onKey = (e) => e.key === 'Escape' && setActiveTreatment(null);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
    };
  }, [activeTreatment]);

  return (
    <div className={styles.page}>
      {/* 1. Hero / Breadcrumb Banner */}
      <section className={styles.hero} aria-labelledby="treatments-page-title">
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
              Treatments
            </span>
          </nav>

          <h1 id="treatments-page-title" className={styles.heroTitle}>
            All Treatments
          </h1>
          <span className={styles.heroUnderline} aria-hidden="true" />
          <p className={styles.heroLead}>
            Comprehensive and personalised homeopathic care for a wide range of chronic and acute
            conditions.
          </p>
        </div>
      </section>

      {/* 2. Treatments Card Grid */}
      <section className={styles.gridSection} aria-label="Homeopathic treatments offered">
        <div className="container">
          <ul className={styles.grid}>
            {TREATMENTS_LIST.map((item) => (
              <li key={item.slug}>
                <article className={styles.card}>
                  <div className={styles.media}>
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      width="420"
                      height="240"
                      onError={(e) => {
                        if (e.currentTarget.dataset.fallbackApplied) return;
                        e.currentTarget.dataset.fallbackApplied = '1';
                        e.currentTarget.src = item.fallbackImage || '/images/about.jpg';
                      }}
                    />
                  </div>

                  <div className={styles.cardBody}>
                    <span className={styles.iconBadge} aria-hidden="true">
                      <Icon name={item.icon} size={30} strokeWidth={1.6} />
                    </span>

                    <h2 className={styles.cardTitle}>{item.title}</h2>
                    <p className={styles.cardDesc}>{item.description}</p>

                    <button
                      type="button"
                      className={styles.learnMore}
                      onClick={() => setActiveTreatment(item)}
                    >
                      <span>Learn More</span>
                      <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Trust / Highlights Strip */}
      <section className={styles.trustSection} aria-label="Why choose our clinic">
        <div className="container">
          <ul className={styles.trustBar}>
            {TRUST_HIGHLIGHTS.map((h) => (
              <li key={h.title} className={styles.trustItem}>
                <span className={styles.trustIcon} aria-hidden="true">
                  <Icon name={h.icon} size={36} strokeWidth={1.4} />
                </span>
                <span>
                  <strong className={styles.trustTitle}>{h.title}</strong>
                  <span className={styles.trustText}>{h.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Pre-Footer Consultation Banner */}
      <section className={styles.ctaWrap} aria-labelledby="treatments-cta-title">
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaLeft} aria-hidden="true">
              <LeafBranch className={styles.ctaLeaf} />
            </div>

            <div className={styles.ctaCopy}>
              <h2 id="treatments-cta-title" className={styles.ctaTitle}>
                Consult Dr. Iqbal R. Ansari
              </h2>
              <p className={styles.ctaText}>
                Book your consultation today for safe, natural and lasting healing with German Homeopathy.
              </p>
            </div>

            <div className={styles.ctaDivider} aria-hidden="true" />

            <button type="button" className={styles.ctaBtn} onClick={() => onBook()}>
              <Icon name="calendar" size={18} />
              <span>Book a Consultation</span>
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Treatment Detail Modal */}
      {activeTreatment && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
        >
          <div className={styles.modalBackdrop} onClick={() => setActiveTreatment(null)} />
          <article className={styles.modalCard}>
            <button
              type="button"
              className={styles.modalClose}
              aria-label="Close treatment details"
              onClick={() => setActiveTreatment(null)}
            >
              <Icon name="close" size={20} strokeWidth={2} />
            </button>

            <div className={styles.modalMedia}>
              <img
                src={activeTreatment.image}
                alt={activeTreatment.title}
                onError={(e) => {
                  if (e.currentTarget.dataset.fallbackApplied) return;
                  e.currentTarget.dataset.fallbackApplied = '1';
                  e.currentTarget.src = activeTreatment.fallbackImage || '/images/about.jpg';
                }}
              />
            </div>

            <div className={styles.modalBody}>
              <div className={styles.modalHead}>
                <span className={styles.modalBadge} aria-hidden="true">
                  <Icon name={activeTreatment.icon} size={26} strokeWidth={1.6} />
                </span>
                <h2 id="treatment-modal-title" className={styles.modalTitle}>
                  {activeTreatment.title}
                </h2>
              </div>

              <p className={styles.modalApproach}>{activeTreatment.approach}</p>

              <h3 className={styles.modalSubhead}>Common concerns we address</h3>
              <ul className={styles.symptomList}>
                {activeTreatment.symptoms.map((sym) => (
                  <li key={sym}>
                    <Icon name="check" size={15} strokeWidth={2.2} />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.modalFoot}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const concern = activeTreatment.title;
                    setActiveTreatment(null);
                    onBook(concern);
                  }}
                >
                  <Icon name="calendar" />
                  Book a Consultation
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setActiveTreatment(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
