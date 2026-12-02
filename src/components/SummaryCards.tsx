import type { Summary } from '../lib/summary';
import { Card } from './ui/Card';
import styles from './SummaryCards.module.css';

interface SummaryItem {
  label: string;
  value: number;
  hint: string;
  alert: boolean; // highlight when the number needs attention
}

export function SummaryCards({ summary }: { summary: Summary }) {
  const items: SummaryItem[] = [
    {
      label: 'Active issues',
      value: summary.activeCount,
      hint: 'Open or in progress',
      alert: false,
    },
    {
      label: 'Critical',
      value: summary.criticalCount,
      hint: 'Fix within 7 days',
      alert: summary.criticalCount > 0,
    },
    {
      label: 'Overdue',
      value: summary.overdueCount,
      hint: 'Past their fix deadline',
      alert: summary.overdueCount > 0,
    },
  ];

  return (
    // A list, so screen readers say "list, 3 items" and read each card in order.
    <ul className={styles.list} aria-label="Summary">
      {items.map((item) => (
        <Card
          as="li"
          key={item.label}
          className={item.alert ? styles.alert : ''}
        >
          <span className={styles.label}>{item.label}</span>
          <span className={styles.value}>{item.value}</span>
          <span className={styles.hint}>{item.hint}</span>
        </Card>
      ))}
    </ul>
  );
}
