import { useState } from 'react';
import Icon from '../../components/Icon/Icon.jsx';
import ProgressButton from '../../components/ProgressButton/ProgressButton.jsx';
import { CLINIC } from '../../data/content.js';
import styles from './ContactPage.module.css';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Swagat+Tower,+Opp.+Laxmi+Park,+Naya+Nagar,+Mira+Road+East,+Maharashtra+401107&output=embed';

function CornerLeaves({ className }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M108 14C82 22 64 42 56 68c26-8 44-28 52-54Z" opacity="0.55" />
        <path d="M52 72C42 50 28 38 8 34c8 20 22 32 44 38Z" opacity="0.4" />
        <path d="M62 72c18 6 38 2 52-10-18-8-38-4-52 10Z" opacity="0.35" />
        <path d="M36 92c8-16 12-34 8-52-10 14-14 34-8 52Z" opacity="0.35" />
      </g>
    </svg>
  );
}

export default function ContactPage({ onNavigate }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus === 'success' || submitStatus === 'error') {
      setSubmitStatus('idle');
    }
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[+]?[\d\s-]{10,15}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 5) {
      next.message = 'Please enter a brief message.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitStatus === 'loading') return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitStatus('loading');
    setTimeout(() => {
      setSubmitStatus('success');
      setForm(INITIAL_FORM);
    }, 650);
  };

  return (
    <div className={styles.page}>
      {/* 1. Hero Banner */}
      <section className={styles.hero} aria-labelledby="contact-title">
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
              Contact
            </span>
          </nav>

          <h1 id="contact-title" className={styles.heroTitle}>
            Contact Us
          </h1>
          <p className={styles.heroLead}>
            Get in touch with Dr. Iqbal R. Ansari&rsquo;s German Homeopathy Clinic for consultation and support.
          </p>
        </div>
      </section>

      {/* 2. Main 2-Column Contact Section */}
      <section className={styles.mainSection} aria-labelledby="get-in-touch-title">
        <div className={`container ${styles.grid}`}>
          {/* Left Column: Get in Touch */}
          <div className={styles.infoCol}>
            <h2 id="get-in-touch-title" className={styles.sectionTitle}>
              Get in Touch
            </h2>
            <p className={styles.intro}>
              We are here to answer your queries and help you book a consultation.
            </p>

            <ul className={styles.infoList}>
              <li className={styles.infoCard}>
                <span className={styles.infoIcon} aria-hidden="true">
                  <Icon name="pin" size={24} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className={styles.infoLabel}>Clinic Address</h3>
                  <p className={styles.infoText}>{CLINIC.address}</p>
                </div>
              </li>

              <li className={styles.infoCard}>
                <span className={styles.infoIcon} aria-hidden="true">
                  <Icon name="phone" size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className={styles.infoLabel}>Phone</h3>
                  <a href={CLINIC.phoneHref} className={styles.infoLink}>
                    {CLINIC.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className={styles.infoCard}>
                <span className={styles.infoIcon} aria-hidden="true">
                  <Icon name="mail" size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className={styles.infoLabel}>Email</h3>
                  <a href={`mailto:${CLINIC.email}`} className={styles.infoLink}>
                    {CLINIC.email}
                  </a>
                </div>
              </li>

              <li className={styles.infoCard}>
                <span className={styles.infoIcon} aria-hidden="true">
                  <Icon name="clock" size={24} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className={styles.infoLabel}>Clinic Timings</h3>
                  <p className={styles.infoText}>
                    Monday – Saturday
                    <br />
                    10:30 AM – 2:00 PM
                    <br />
                    5:30 PM – 9:00 PM
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column: Send Us a Message Card */}
          <div className={styles.formCard}>
            <CornerLeaves className={styles.cornerLeaves} />

            <h2 className={styles.formTitle}>Send Us a Message</h2>
            <p className={styles.formSub}>Fill in your details and we will get back to you soon.</p>

            {submitStatus === 'success' && (
              <div className={styles.successBanner} role="status">
                <Icon name="check" size={18} strokeWidth={2.2} />
                <span>
                  Thank you! Your message has been received. Our clinic team will contact you shortly.
                </span>
              </div>
            )}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span>Your Name *</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    required
                  />
                  {errors.name && (
                    <em id="err-name" className={styles.error}>
                      {errors.name}
                    </em>
                  )}
                </label>

                <label className={styles.field}>
                  <span>Phone Number *</span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                    required
                  />
                  {errors.phone && (
                    <em id="err-phone" className={styles.error}>
                      {errors.phone}
                    </em>
                  )}
                </label>
              </div>

              <label className={styles.field}>
                <span>Email Address</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && (
                  <em id="err-email" className={styles.error}>
                    {errors.email}
                  </em>
                )}
              </label>

              <label className={styles.field}>
                <span>Your Message *</span>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  required
                />
                {errors.message && (
                  <em id="err-message" className={styles.error}>
                    {errors.message}
                  </em>
                )}
              </label>

              <ProgressButton
                status={submitStatus}
                idleLabel="Send Message"
                loadingLabel="Sending…"
                successLabel="Message Sent"
                errorLabel="Try Again"
                icon="send"
                className={styles.submitBtn}
              />
            </form>
          </div>
        </div>
      </section>

      {/* 3. Map Section */}
      <section className={styles.mapSection} aria-labelledby="find-map-title">
        <div className={`container ${styles.mapGrid}`}>
          <div className={styles.mapFrame}>
            <iframe
              title="Dr. Iqbal R. Ansari's German Homeopathy Clinic location map"
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <aside className={styles.mapCard}>
            <div className={styles.mapCardHead}>
              <Icon name="map" size={26} strokeWidth={1.7} className={styles.mapIcon} />
              <h2 id="find-map-title" className={styles.mapTitle}>
                Find Us on Map
              </h2>
            </div>
            <p className={styles.mapText}>
              Visit our clinic at Mira Road (E), Mumbai for consultation and personalised homeopathic care.
            </p>
            <a
              href={CLINIC.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapBtn}
            >
              <span>View on Google Maps</span>
              <Icon name="arrowUpRight" size={16} strokeWidth={2} />
            </a>
          </aside>
        </div>
      </section>
    </div>
  );
}
