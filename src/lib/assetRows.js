import { isActive, isOverdue, riskScore } from './risk.js';

// Turns assets + issues into one row per asset for the dashboard table.
export function buildAssetRows(assets, issues) {
  return assets.map((asset) => {
    const assetIssues = issues.filter((issue) => issue.assetId === asset.id);
    return {
      asset,
      issues: assetIssues,
      riskScore: riskScore(assetIssues),
      activeCount: assetIssues.filter(isActive).length,
      overdueCount: assetIssues.filter((issue) => isOverdue(issue)).length,
    };
  });
}

// Keeps rows that match the search text and the severity filter.
// search:   matches asset name, URL, owner team, or any issue title or CVE on the asset.
// severity: 'all', or keep assets with at least one ACTIVE issue of that severity.
export function filterRows(rows, search, severity) {
  const text = search.trim().toLowerCase();

  return rows.filter((row) => {
    if (severity !== 'all') {
      const hasSeverity = row.issues.some(
        (issue) => isActive(issue) && issue.severity === severity,
      );
      if (!hasSeverity) return false;
    }

    if (text === '') return true;

    const assetText = `${row.asset.name} ${row.asset.url} ${row.asset.ownerTeam}`;
    if (assetText.toLowerCase().includes(text)) return true;

    return row.issues.some((issue) =>
      `${issue.title} ${issue.cveId || ''}`.toLowerCase().includes(text),
    );
  });
}

// Sort options shown in the dropdown. Numbers sort highest first, names A to Z.
export const SORT_OPTIONS = {
  riskScore: 'Risk score',
  overdueCount: 'Overdue issues',
  activeCount: 'Active issues',
  name: 'Name',
};

// Returns a sorted copy. Ties are sorted by name so the order never jumps around.
export function sortRows(rows, sortBy) {
  return [...rows].sort((a, b) => {
    if (sortBy !== 'name' && b[sortBy] !== a[sortBy]) {
      return b[sortBy] - a[sortBy];
    }
    return a.asset.name.localeCompare(b.asset.name);
  });
}
