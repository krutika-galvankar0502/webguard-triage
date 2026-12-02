import { riskScore, isOverdue, daysOpen, scoreBreakdown } from './risk';
import type { Issue } from '../types';

// A fixed "today" so the tests give the same result on any day.
const NOW = new Date('2026-12-01T12:00:00Z');

// Builds an issue found `days` days before NOW.
function issueFound(days: number, fields: Partial<Issue>) {
  const discoveredAt = new Date(NOW.getTime() - days * 24 * 60 * 60 * 1000);
  return {
    status: 'open' as const,
    severity: 'medium' as const,
    ...fields,
    discoveredAt: discoveredAt.toISOString(),
  };
}

describe('riskScore', () => {
  it('adds points for each active issue by severity', () => {
    const issues: Pick<Issue, 'severity' | 'status'>[] = [
      { severity: 'critical', status: 'open' },
      { severity: 'high', status: 'in_progress' },
      { severity: 'medium', status: 'open' },
      { severity: 'low', status: 'open' },
    ];
    expect(riskScore(issues)).toBe(10 + 5 + 2 + 1);
  });

  it('ignores resolved and accepted-risk issues', () => {
    const issues: Pick<Issue, 'severity' | 'status'>[] = [
      { severity: 'critical', status: 'resolved' },
      { severity: 'critical', status: 'accepted_risk' },
      { severity: 'high', status: 'open' },
    ];
    expect(riskScore(issues)).toBe(5);
  });

  it('is 0 when there are no issues', () => {
    expect(riskScore([])).toBe(0);
  });
});

describe('isOverdue', () => {
  it('critical: fine on day 7, overdue on day 8', () => {
    expect(isOverdue(issueFound(7, { severity: 'critical' }), NOW)).toBe(false);
    expect(isOverdue(issueFound(8, { severity: 'critical' }), NOW)).toBe(true);
  });

  it('high: fine on day 30, overdue on day 31', () => {
    expect(isOverdue(issueFound(30, { severity: 'high' }), NOW)).toBe(false);
    expect(isOverdue(issueFound(31, { severity: 'high' }), NOW)).toBe(true);
  });

  it('medium and low use 60 and 90 days', () => {
    expect(isOverdue(issueFound(61, { severity: 'medium' }), NOW)).toBe(true);
    expect(isOverdue(issueFound(90, { severity: 'low' }), NOW)).toBe(false);
    expect(isOverdue(issueFound(91, { severity: 'low' }), NOW)).toBe(true);
  });

  it('is never overdue once resolved or accepted', () => {
    expect(isOverdue(issueFound(365, { status: 'resolved' }), NOW)).toBe(false);
    expect(isOverdue(issueFound(365, { status: 'accepted_risk' }), NOW)).toBe(
      false,
    );
  });
});

describe('daysOpen', () => {
  it('counts whole days only', () => {
    expect(daysOpen(issueFound(3.5, {}), NOW)).toBe(3);
  });
});

describe('scoreBreakdown', () => {
  it('lists points per severity for active issues, most severe first', () => {
    const issues: Pick<Issue, 'severity' | 'status'>[] = [
      { severity: 'high', status: 'open' },
      { severity: 'critical', status: 'open' },
      { severity: 'high', status: 'in_progress' },
      { severity: 'low', status: 'resolved' }, // not active, so not listed
    ];
    expect(scoreBreakdown(issues)).toEqual([
      { severity: 'critical', count: 1, points: 10 },
      { severity: 'high', count: 2, points: 10 },
    ]);
  });

  it('adds up to the same number as riskScore', () => {
    const issues: Pick<Issue, 'severity' | 'status'>[] = [
      { severity: 'critical', status: 'open' },
      { severity: 'medium', status: 'open' },
      { severity: 'medium', status: 'in_progress' },
    ];
    const total = scoreBreakdown(issues).reduce(
      (sum, part) => sum + part.points,
      0,
    );
    expect(total).toBe(riskScore(issues));
  });
});
