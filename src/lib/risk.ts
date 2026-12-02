// Business rules for prioritizing issues.
// Plain functions, so they are easy to test and reuse.
import type { Issue, Severity } from '../types';
import { SEVERITIES } from '../types';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// Points each active issue adds to an asset's risk score.
export const SEVERITY_POINTS: Record<Severity, number> = {
  critical: 10,
  high: 5,
  medium: 2,
  low: 1,
};

// Days allowed to fix an issue before it is overdue.
export const SLA_DAYS: Record<Severity, number> = {
  critical: 7,
  high: 30,
  medium: 60,
  low: 90,
};

// Functions below only need these fields, so tests can pass small objects.
type IssueStatusAndSeverity = Pick<Issue, 'status' | 'severity'>;
type DatedIssue = IssueStatusAndSeverity & Pick<Issue, 'discoveredAt'>;

// An issue still needs work if it is open or in progress.
export function isActive(issue: Pick<Issue, 'status'>): boolean {
  return issue.status === 'open' || issue.status === 'in_progress';
}

// Sum of severity points for the active issues.
export function riskScore(issues: IssueStatusAndSeverity[]): number {
  let score = 0;
  for (const issue of issues) {
    if (isActive(issue)) {
      score += SEVERITY_POINTS[issue.severity];
    }
  }
  return score;
}

// Whole days since the issue was found.
// "now" is a parameter so tests can use a fixed date.
export function daysOpen(
  issue: Pick<Issue, 'discoveredAt'>,
  now: Date = new Date(),
): number {
  const ageMs = now.getTime() - new Date(issue.discoveredAt).getTime();
  return Math.floor(ageMs / ONE_DAY_MS);
}

// Overdue = still active and open longer than its SLA.
// Example: a critical issue is fine on day 7 and overdue on day 8.
export function isOverdue(issue: DatedIssue, now: Date = new Date()): boolean {
  return isActive(issue) && daysOpen(issue, now) > SLA_DAYS[issue.severity];
}

export interface ScorePart {
  severity: Severity;
  count: number; // how many active issues of this severity
  points: number; // count × points per issue
}

// Explains a risk score: one part per severity that has active issues,
// most severe first. Example: [{ severity: 'critical', count: 1, points: 10 }, ...]
export function scoreBreakdown(issues: IssueStatusAndSeverity[]): ScorePart[] {
  const parts: ScorePart[] = [];
  for (const severity of SEVERITIES) {
    const count = issues.filter(
      (issue) => isActive(issue) && issue.severity === severity,
    ).length;
    if (count > 0) {
      parts.push({
        severity,
        count,
        points: count * SEVERITY_POINTS[severity],
      });
    }
  }
  return parts;
}
