import type { Issue } from '../types';
import { isActive, isOverdue } from './risk';

export interface Summary {
  activeCount: number;
  criticalCount: number;
  overdueCount: number;
}

// Headline numbers across ALL assets, for the top of the dashboard.
export function summarize(issues: Issue[], now: Date = new Date()): Summary {
  const active = issues.filter(isActive);
  return {
    activeCount: active.length,
    criticalCount: active.filter((issue) => issue.severity === 'critical')
      .length,
    overdueCount: active.filter((issue) => isOverdue(issue, now)).length,
  };
}
