import { sortIssues } from './issues';
import type { Issue } from '../types';

describe('sortIssues', () => {
  it('puts the most severe first, then the oldest', () => {
    const issues = [
      {
        id: 'new-high',
        severity: 'high',
        discoveredAt: '2026-11-20T00:00:00Z',
      },
      {
        id: 'old-high',
        severity: 'high',
        discoveredAt: '2026-10-01T00:00:00Z',
      },
      {
        id: 'critical',
        severity: 'critical',
        discoveredAt: '2026-11-25T00:00:00Z',
      },
    ] as Issue[];

    expect(sortIssues(issues).map((issue) => issue.id)).toEqual([
      'critical',
      'old-high',
      'new-high',
    ]);
  });

  it('keeps the same order when only a status changes', () => {
    const before = [
      {
        id: 'a',
        severity: 'critical',
        status: 'open',
        discoveredAt: '2026-11-01T00:00:00Z',
      },
      {
        id: 'b',
        severity: 'low',
        status: 'open',
        discoveredAt: '2026-11-01T00:00:00Z',
      },
    ] as Issue[];
    const after = before.map((issue) =>
      issue.id === 'a' ? { ...issue, status: 'resolved' as const } : issue,
    );

    const ids = (list: Issue[]) => sortIssues(list).map((issue) => issue.id);
    expect(ids(after)).toEqual(ids(before));
  });
});
