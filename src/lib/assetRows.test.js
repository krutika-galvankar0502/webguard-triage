import { buildAssetRows, sortByRisk } from './assetRows.js';

const assets = [
  { id: 'a1', name: 'Blog' },
  { id: 'a2', name: 'Checkout' },
  { id: 'a3', name: 'API' },
];

const today = new Date().toISOString();
const issues = [
  { assetId: 'a2', severity: 'critical', status: 'open', discoveredAt: today },
  { assetId: 'a2', severity: 'low', status: 'resolved', discoveredAt: today },
  { assetId: 'a1', severity: 'high', status: 'open', discoveredAt: today },
];

describe('buildAssetRows', () => {
  it('makes one row per asset with its numbers', () => {
    const rows = buildAssetRows(assets, issues);
    expect(rows).toHaveLength(3);
    expect(rows[1]).toMatchObject({
      riskScore: 10,
      activeCount: 1,
      overdueCount: 0,
    });
  });

  it('gives an asset with no issues a score of 0', () => {
    const rows = buildAssetRows(assets, issues);
    expect(rows[2].riskScore).toBe(0);
  });
});

describe('sortByRisk', () => {
  it('puts the highest risk first', () => {
    const rows = sortByRisk(buildAssetRows(assets, issues));
    expect(rows.map((row) => row.asset.name)).toEqual([
      'Checkout',
      'Blog',
      'API',
    ]);
  });

  it('does not change the original array', () => {
    const rows = buildAssetRows(assets, issues);
    sortByRisk(rows);
    expect(rows[0].asset.name).toBe('Blog');
  });
});
