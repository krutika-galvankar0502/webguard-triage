import { useIssuesContext } from '../context/IssuesContext';
import styles from './StatusNotice.module.css';

// Toast that reports the result of a status change.
// The live region is always on the page and only its text changes,
// because screen readers can miss a live region that appears with text already in it.
export function StatusNotice() {
  const { notice, dismissNotice } = useIssuesContext();

  return (
    <div className={styles.region} role="status" aria-live="polite">
      {notice && (
        <div className={`${styles.toast} ${styles[notice.type]}`}>
          <span aria-hidden="true">{notice.type === 'error' ? '⚠' : '✓'}</span>
          <span className={styles.text}>{notice.text}</span>
          <button
            type="button"
            className={styles.close}
            onClick={dismissNotice}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
