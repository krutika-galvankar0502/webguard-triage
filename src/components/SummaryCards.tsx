import type { Summary } from '../lib/summary';

interface Card {
  label: string;
  value: number;
  hint: string;
  alert: boolean; // highlight when the number needs attention
}

export function SummaryCards({ summary }: { summary: Summary }) {
  const cards: Card[] = [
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
    <ul className="summary" aria-label="Summary">
      {cards.map((card) => (
        <li
          key={card.label}
          className={
            card.alert ? 'summary-card summary-card--alert' : 'summary-card'
          }
        >
          <span className="summary-label">{card.label}</span>
          <span className="summary-value">{card.value}</span>
          <span className="muted small">{card.hint}</span>
        </li>
      ))}
    </ul>
  );
}
