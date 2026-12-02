import { isActive, isOverdue, riskScore } from './risk.js';

// Turns assets + issues into one row per asset for the dashboard table.
export function buildAssetRows(assets, issues) {
  return assets.map((asset) => {
    const assetIssues = issues.filter((issue) => issue.assetId === asset.id);
    return {
      asset,
      riskScore: riskScore(assetIssues),
      activeCount: assetIssues.filter(isActive).length,
      overdueCount: assetIssues.filter((issue) => isOverdue(issue)).length,
    };
  });
}

// Riskiest first. Ties are sorted by name so the order never jumps around.
export function sortByRisk(rows) {
  return [...rows].sort((a, b) => {
    if (b.riskScore !== a.riskScore) return b.riskScore - a.riskScore;
    return a.asset.name.localeCompare(b.asset.name);
  });
}
