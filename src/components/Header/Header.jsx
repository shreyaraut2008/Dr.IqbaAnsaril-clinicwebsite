import { useEffect, useRef, useState } from 'react';
import Icon, { LeafEmblem } from '../Icon/Icon.jsx';
import MagneticButton from '../MagneticButton/MagneticButton.jsx';
import { CLINIC, NAV_LINKS, TREATMENTS } from '../../data/content.js';
import styles from './Header.module.css';

export default function Header({ currentPage = 'home', onNavigate, onBook }) {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isMobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const [isScrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const activeHref = `#${currentPage}`;

  // Elevate header once page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click / Escape.
  useEffect(() => {
    if (!isDropdownOpen) return undefined;
    const onPointer = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setDropdownOpen(false);
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [isDropdownOpen]);

  // Lock body scroll + Escape for the mobile drawer.
  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    document.body.classList.add('no-scroll');
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
    };
  }, [isDrawerOpen]);

  // Close drawer when resizing up to desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)');
    const onChange = (e) => e.matches && setDrawerOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleNav = (href, e) => {
    if (e) e.preventDefault();
    setDropdownOpen(false);
    setDrawerOpen(false);
    if (onNavigate) {
      if (href === '#about') {
        onNavigate('about', '#about');
      } else if (href === '#treatments') {
        onNavigate('treatments', '#treatments');
      } else if (href === '#blog') {
        onNavigate('blog', '#blog');
      } else if (href === '#contact') {
        onNavigate('contact', '#contact');
      } else {
        onNavigate('home', href);
      }
    }
  };

  const handleBook = () => {
    setDrawerOpen(false);
    onBook();
  };

  return (
    <>
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.brand} onClick={(e) => handleNav('#home', e)} aria-label="German Homeopathy Clinic – Home">
          <LeafEmblem size={54} className={styles.emblem} />
          <span className={styles.brandText}>
            <span className={styles.brandName}>{CLINIC.name}</span>
            <span className={styles.brandTitle}>{CLINIC.title}</span>
            <span className={styles.brandTag}>{CLINIC.tagline}</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) =>
              link.hasDropdown ? (
                <li
                  key={link.label}
                  className={styles.dropdownWrap}
                  ref={dropdownRef}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setDropdownOpen(true)}
                  onPointerLeave={(e) => e.pointerType === 'mouse' && setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    className={`${styles.navLink} ${activeHref === link.href ? styles.active : ''}`}
                    aria-haspopup="true"
                    aria-expanded={isDropdownOpen}
                    aria-controls="treatments-menu"
                    onClick={() => setDropdownOpen((v) => !v)}
                  >
                    {link.label}
                    <Icon
                      name="chevronDown"
                      size={14}
                      strokeWidth={2}
                      className={`${styles.chevron} ${isDropdownOpen ? styles.chevronOpen : ''}`}
                    />
                  </button>
                  <div
                    id="treatments-menu"
                    className={`${styles.dropdown} ${isDropdownOpen ? styles.dropdownOpen : ''}`}
                  >
                    <ul>
                      {TREATMENTS.map((t) => (
                        <li key={t.label}>
                          <a href={t.href} className={styles.dropdownLink} onClick={(e) => handleNav('#treatments', e)}>
                            <span className={styles.dropdownIcon}>
                              <Icon name={t.icon} size={18} />
                            </span>
                            {t.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <a href="#treatments" className={styles.dropdownAll} onClick={(e) => handleNav('#treatments', e)}>
                      View all treatments <Icon name="arrowRight" size={14} />
                    </a>
                  </div>
                </li>
              ) : (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`${styles.navLink} ${activeHref === link.href ? styles.active : ''} ${
                      activeHref === '#about' && link.href === '#about' ? styles.activeAbout : ''
                    }`}
                    aria-current={activeHref === link.href ? 'page' : undefined}
                    onClick={(e) => handleNav(link.href, e)}
                  >
                    {link.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>

        <MagneticButton type="button" className={`btn btn-primary ${styles.cta}`} onClick={handleBook}>
          <Icon name="calendar" />
          Book a Consultation
        </MagneticButton>

        <button
          type="button"
          className={styles.burger}
          aria-label="Open menu"
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-drawer"
          onClick={() => setDrawerOpen(true)}
        >
          <Icon name="menu" size={26} strokeWidth={1.8} />
        </button>
      </div>
    </header>

      {/* Mobile drawer */}
      <div
        className={`${styles.backdrop} ${isDrawerOpen ? styles.backdropOpen : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-drawer"
        className={`${styles.drawer} ${isDrawerOpen ? styles.drawerOpen : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isDrawerOpen}
        inert={isDrawerOpen ? undefined : ''}
      >
        <div className={styles.drawerHead}>
          <LeafEmblem size={42} />
          <span className={styles.drawerTitle}>German Homeopathy Clinic</span>
          <button type="button" className={styles.drawerClose} aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
            <Icon name="close" size={22} strokeWidth={1.8} />
          </button>
        </div>
        <ul className={styles.drawerList}>
          {NAV_LINKS.map((link) =>
            link.hasDropdown ? (
              <li key={link.label}>
                <button
                  type="button"
                  className={styles.drawerLink}
                  aria-expanded={isMobileTreatmentsOpen}
                  onClick={() => setMobileTreatmentsOpen((v) => !v)}
                >
                  {link.label}
                  <Icon
                    name="chevronDown"
                    size={18}
                    className={`${styles.chevron} ${isMobileTreatmentsOpen ? styles.chevronOpen : ''}`}
                  />
                </button>
                <ul className={`${styles.drawerSub} ${isMobileTreatmentsOpen ? styles.drawerSubOpen : ''}`}>
                  {TREATMENTS.map((t) => (
                    <li key={t.label}>
                      <a href={t.href} onClick={(e) => handleNav('#treatments', e)}>
                        <Icon name={t.icon} size={18} />
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={link.label}>
                <a href={link.href} className={styles.drawerLink} onClick={(e) => handleNav(link.href, e)}>
                  {link.label}
                </a>
              </li>
            )
          )}
        </ul>
        <div className={styles.drawerFoot}>
          <button type="button" className="btn btn-primary" onClick={handleBook}>
            <Icon name="calendar" /> Book a Consultation
          </button>
          <a href={CLINIC.phoneHref} className="btn btn-outline">
            <Icon name="phone" /> {CLINIC.phoneDisplay}
          </a>
          <p className={styles.drawerHours}>
            <Icon name="clock" size={16} /> Mon – Sat · 10:30 AM – 2:00 PM, 5:30 PM – 9:00 PM
          </p>
        </div>
      </aside>
    </>
  );
}
