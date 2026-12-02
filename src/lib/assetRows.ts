import type { Asset, Issue, Severity } from '../types';
import { isActive, isOverdue, riskScore } from './risk';

// One row in the dashboard table.
export interface AssetRow {
  asset: Asset;
  issues: Issue[];
  riskScore: number;
  activeCount: number;
  overdueCount: number;
}

// Turns assets + issues into one row per asset for the dashboard table.
export function buildAssetRows(assets: Asset[], issues: Issue[]): AssetRow[] {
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

export type SeverityFilter = Severity | 'all';

// Keeps rows that match the search text and the severity filter.
// search:   matches asset name, URL, owner team, or any issue title or CVE on the asset.
// severity: 'all', or keep assets with at least one ACTIVE issue of that severity.
export function filterRows(
  rows: AssetRow[],
  search: string,
  severity: SeverityFilter,
): AssetRow[] {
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

export type SortBy = 'riskScore' | 'overdueCount' | 'activeCount' | 'name';

// Sort options shown in the dropdown. Numbers sort highest first, names A to Z.
export const SORT_OPTIONS: Record<SortBy, string> = {
  riskScore: 'Risk score',
  overdueCount: 'Overdue issues',
  activeCount: 'Active issues',
  name: 'Name',
};

// Returns a sorted copy. Ties are sorted by name so the order never jumps around.
export function sortRows(rows: AssetRow[], sortBy: SortBy): AssetRow[] {
  return [...rows].sort((a, b) => {
    if (sortBy !== 'name' && b[sortBy] !== a[sortBy]) {
      return b[sortBy] - a[sortBy];
    }
    return a.asset.name.localeCompare(b.asset.name);
  });
}
