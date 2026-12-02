import { SEVERITIES, SEVERITY_LABELS } from '../types';
import { SEVERITY_POINTS, SLA_DAYS } from '../lib/risk';
import styles from './RiskScoreHelp.module.css';

// "How is risk score calculated?" panel.
// Uses the native <details>/<summary> element: it opens and closes with mouse,
// keyboard and touch, and screen readers announce it, with no JavaScript needed.
// The numbers come from the same constants the calculation uses, so this text
// can never disagree with the real rules.
export function RiskScoreHelp() {
  return (
    <details className={styles.help}>
      <summary>How is risk score calculated?</summary>
      <div className={styles.body}>
        <p>Each open or in-progress issue adds points by severity:</p>
        <ul className={styles.list}>
          {SEVERITIES.map((severity) => (
            <li key={severity}>
              {SEVERITY_LABELS[severity]}:{' '}
              <strong>{SEVERITY_POINTS[severity]}</strong>{' '}
              {SEVERITY_POINTS[severity] === 1 ? 'point' : 'points'}, overdue
              after <strong>{SLA_DAYS[severity]}</strong> days
            </li>
          ))}
        </ul>
        <p>
          Resolved and accepted-risk issues add 0 points and are never overdue.
        </p>
      </div>
    </details>
  );
}
