import { useEffect, useRef, useState } from 'react';
import Icon, { LeafEmblem } from '../Icon/Icon.jsx';
import ProgressButton from '../ProgressButton/ProgressButton.jsx';
import { CLINIC, CONDITIONS } from '../../data/content.js';
import styles from './ConsultationModal.module.css';

const EMPTY = { name: '', phone: '', concern: '', date: '', mode: 'In-clinic', message: '' };

export default function ConsultationModal({ isOpen, onClose, presetConcern = '' }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);
  const lastFocused = useRef(null);

  // Reset / preset when opened.
  useEffect(() => {
    if (isOpen) {
      setForm({ ...EMPTY, concern: presetConcern });
      setErrors({});
      setStatus('idle');
    }
  }, [isOpen, presetConcern]);

  // Scroll lock, focus management, Escape + focus trap.
  useEffect(() => {
    if (!isOpen) return undefined;
    lastFocused.current = document.activeElement;
    document.body.classList.add('no-scroll');
    const t = setTimeout(() => firstFieldRef.current?.focus(), 60);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
      lastFocused.current?.focus?.();
    };
  }, [isOpen, onClose]);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[+]?[\d\s-]{10,15}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.';
    if (!form.concern) next.concern = 'Please select a concern.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus('submitting');
    // Placeholder for API integration.
    setTimeout(() => setStatus('success'), 700);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className={`${styles.overlay} ${isOpen ? styles.open : ''}`} aria-hidden={!isOpen}>
      <div className={styles.backdrop} onClick={onClose} />
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consult-title"
        inert={isOpen ? undefined : ''}
      >
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close consultation form">
          <Icon name="close" size={22} strokeWidth={1.8} />
        </button>

        <header className={styles.head}>
          <LeafEmblem size={48} />
          <div>
            <h2 id="consult-title" className={styles.title}>Book a Consultation</h2>
            <p className={styles.sub}>Our team will call you back to confirm your slot.</p>
          </div>
        </header>

        {status === 'success' ? (
          <div className={styles.success} role="status">
            <span className={styles.successIcon}>
              <Icon name="check" size={30} strokeWidth={2.2} />
            </span>
            <h3>Thank you, {form.name.split(' ')[0]}!</h3>
            <p>
              Your request has been received. We&rsquo;ll call you on <strong>{form.phone}</strong> during clinic
              hours to confirm your appointment.
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.row}>
              <label className={styles.field}>
                <span>Full Name *</span>
                <input
                  ref={firstFieldRef}
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  aria-invalid={!!errors.name}
                  placeholder="e.g. Priya Sharma"
                />
                {errors.name && <em className={styles.error}>{errors.name}</em>}
              </label>
              <label className={styles.field}>
                <span>Phone Number *</span>
                <input
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  aria-invalid={!!errors.phone}
                  placeholder="+91 98XXX XXXXX"
                />
                {errors.phone && <em className={styles.error}>{errors.phone}</em>}
              </label>
            </div>

            <div className={styles.row}>
              <label className={styles.field}>
                <span>Health Concern *</span>
                <select value={form.concern} onChange={update('concern')} aria-invalid={!!errors.concern}>
                  <option value="">Select a concern</option>
                  {CONDITIONS.map((c) => (
                    <option key={c.title} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
                {errors.concern && <em className={styles.error}>{errors.concern}</em>}
              </label>
              <label className={styles.field}>
                <span>Preferred Date</span>
                <input type="date" min={today} value={form.date} onChange={update('date')} />
              </label>
            </div>

            <fieldset className={styles.modes}>
              <legend>Consultation Type</legend>
              {['In-clinic', 'Online'].map((m) => (
                <label key={m} className={`${styles.mode} ${form.mode === m ? styles.modeActive : ''}`}>
                  <input type="radio" name="mode" value={m} checked={form.mode === m} onChange={update('mode')} />
                  {m}
                </label>
              ))}
            </fieldset>

            <label className={styles.field}>
              <span>Message (optional)</span>
              <textarea rows={3} value={form.message} onChange={update('message')} placeholder="Briefly describe your symptoms" />
            </label>

            <ProgressButton
              status={status === 'submitting' ? 'loading' : status === 'error' ? 'error' : 'idle'}
              idleLabel="Request Appointment"
              loadingLabel="Booking…"
              successLabel="Booked"
              errorLabel="Retry"
              icon="calendar"
              className={styles.submit}
            />
            <p className={styles.note}>
              Prefer to talk? Call <a href={CLINIC.phoneHref}>{CLINIC.phoneDisplay}</a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
