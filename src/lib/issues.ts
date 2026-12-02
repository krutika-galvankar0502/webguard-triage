import type { Issue } from '../types';
import { SEVERITIES } from '../types';

// Order for an asset's issue list: most severe first, then oldest first.
// Status is NOT part of the order on purpose: if resolving an issue moved its card,
// it would jump away from the user's cursor and keyboard focus.
export function sortIssues(issues: Issue[]): Issue[] {
  return [...issues].sort((a, b) => {
    const bySeverity =
      SEVERITIES.indexOf(a.severity) - SEVERITIES.indexOf(b.severity);
    if (bySeverity !== 0) return bySeverity;
    return a.discoveredAt.localeCompare(b.discoveredAt);
  });
}
