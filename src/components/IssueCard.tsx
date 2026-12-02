import type { Issue } from '../types';
import { CATEGORY_LABELS } from '../types';
import { daysOpen, isActive, isOverdue, SLA_DAYS } from '../lib/risk';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { SeverityBadge } from './SeverityBadge';
import { StatusSelect } from './StatusSelect';
import styles from './IssueCard.module.css';

export function IssueCard({ issue }: { issue: Issue }) {
  const age = daysOpen(issue);
  const overdue = isOverdue(issue);
  const titleId = `${issue.id}-title`;

  return (
    // Closed issues stay in the list but are dimmed.
    <Card as="article" className={isActive(issue) ? '' : styles.closed}>
      <div className={styles.top}>
        <div className={styles.badges}>
          <SeverityBadge severity={issue.severity} />
          {overdue && (
            <Badge variant="danger">
              Overdue by {age - SLA_DAYS[issue.severity]}d
            </Badge>
          )}
        </div>
        <StatusSelect issue={issue} titleId={titleId} />
      </div>

      <h3 id={titleId} className={styles.title}>
        {issue.title}
      </h3>
      <p className={styles.meta}>
        {CATEGORY_LABELS[issue.category]}
        {issue.cveId && ` · ${issue.cveId}`} · Found {age}{' '}
        {age === 1 ? 'day' : 'days'} ago
      </p>

      <p className={styles.text}>{issue.description}</p>
      <p className={styles.text}>
        <strong>Fix: </strong>
        {issue.recommendation}
      </p>
    </Card>
  );
}
