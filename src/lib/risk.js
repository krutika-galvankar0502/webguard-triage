// Business rules for prioritizing issues.
// Plain functions, so they are easy to test and reuse.

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// Points each active issue adds to an asset's risk score.
export const SEVERITY_POINTS = {
  critical: 10,
  high: 5,
  medium: 2,
  low: 1,
};

// Days allowed to fix an issue before it is overdue.
export const SLA_DAYS = {
  critical: 7,
  high: 30,
  medium: 60,
  low: 90,
};

// An issue still needs work if it is open or in progress.
export function isActive(issue) {
  return issue.status === 'open' || issue.status === 'in_progress';
}

// Sum of severity points for the active issues.
export function riskScore(issues) {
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
export function daysOpen(issue, now = new Date()) {
  const ageMs = now.getTime() - new Date(issue.discoveredAt).getTime();
  return Math.floor(ageMs / ONE_DAY_MS);
}

// Overdue = still active and open longer than its SLA.
// Example: a critical issue is fine on day 7 and overdue on day 8.
export function isOverdue(issue, now = new Date()) {
  return isActive(issue) && daysOpen(issue, now) > SLA_DAYS[issue.severity];
}
