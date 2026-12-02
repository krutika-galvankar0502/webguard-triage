import { summarize } from './summary';
import type { Issue } from '../types';

const NOW = new Date('2026-12-01T12:00:00Z');

describe('summarize', () => {
  it('counts active, critical and overdue issues', () => {
    const issues = [
      // Active critical found 20 days ago: active, critical, overdue (SLA is 7 days).
      {
        severity: 'critical',
        status: 'open',
        discoveredAt: '2026-11-11T12:00:00Z',
      },
      // Active high found 2 days ago: active only.
      {
        severity: 'high',
        status: 'in_progress',
        discoveredAt: '2026-11-29T12:00:00Z',
      },
      // Resolved critical: not counted anywhere.
      {
        severity: 'critical',
        status: 'resolved',
        discoveredAt: '2026-01-01T12:00:00Z',
      },
    ] as Issue[];

    expect(summarize(issues, NOW)).toEqual({
      activeCount: 2,
      criticalCount: 1,
      overdueCount: 1,
    });
  });

  it('returns zeros when there are no issues', () => {
    expect(summarize([], NOW)).toEqual({
      activeCount: 0,
      criticalCount: 0,
      overdueCount: 0,
    });
  });
});
