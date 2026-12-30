import Icon from '../Icon/Icon.jsx';
import styles from './ProgressButton.module.css';

/**
 * Button-to-progress submission button.
 * status: 'idle' | 'loading' | 'success' | 'error'
 */
export default function ProgressButton({
  status = 'idle',
  idleLabel = 'Submit',
  loadingLabel = 'Sending…',
  successLabel = 'Sent',
  errorLabel = 'Retry',
  icon = 'send',
  className = '',
  disabled = false,
  type = 'submit',
  onClick,
}) {
  const isBusy = status === 'loading';
  const stateClass =
    status === 'loading'
      ? styles.loading
      : status === 'success'
      ? styles.success
      : status === 'error'
      ? styles.error
      : '';

  return (
    <button
      type={type}
      disabled={disabled || isBusy}
      aria-busy={isBusy}
      onClick={onClick}
      className={`${styles.btn} ${stateClass} ${className}`}
    >
      <span className={styles.inner}>
        {status === 'loading' && (
          <>
            <span className={styles.spinner} aria-hidden="true" />
            <span>{loadingLabel}</span>
          </>
        )}
        {status === 'success' && (
          <>
            <Icon name="check" size={17} strokeWidth={2.4} />
            <span>{successLabel}</span>
          </>
        )}
        {status === 'error' && (
          <>
            <Icon name="alertCircle" size={17} strokeWidth={2} />
            <span>{errorLabel}</span>
          </>
        )}
        {status === 'idle' && (
          <>
            {icon && <Icon name={icon} size={16} strokeWidth={2} />}
            <span>{idleLabel}</span>
          </>
        )}
      </span>
    </button>
  );
}
