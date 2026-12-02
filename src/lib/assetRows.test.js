import { buildAssetRows, filterRows, sortRows } from './assetRows.js';

const assets = [
  { id: 'a1', name: 'Blog', url: 'https://blog.example', ownerTeam: 'Growth' },
  {
    id: 'a2',
    name: 'Checkout',
    url: 'https://checkout.example',
    ownerTeam: 'Payments',
  },
  { id: 'a3', name: 'API', url: 'https://api.example', ownerTeam: 'Platform' },
];

const today = new Date().toISOString();
const issues = [
  {
    assetId: 'a2',
    title: 'Public /.env file',
    severity: 'critical',
    status: 'open',
    discoveredAt: today,
  },
  {
    assetId: 'a2',
    title: 'Old cookie',
    severity: 'low',
    status: 'resolved',
    discoveredAt: today,
  },
  {
    assetId: 'a1',
    title: 'jQuery 1.12.4 with known XSS',
    cveId: 'CVE-2020-11022',
    severity: 'high',
    status: 'open',
    discoveredAt: today,
  },
];

const rows = buildAssetRows(assets, issues);
const names = (list) => list.map((row) => row.asset.name);

describe('buildAssetRows', () => {
  it('makes one row per asset with its numbers', () => {
    expect(rows).toHaveLength(3);
    expect(rows[1]).toMatchObject({
      riskScore: 10,
      activeCount: 1,
      overdueCount: 0,
    });
  });

  it('gives an asset with no issues a score of 0', () => {
    expect(rows[2].riskScore).toBe(0);
  });
});

describe('filterRows', () => {
  it('returns everything with no search and severity "all"', () => {
    expect(filterRows(rows, '', 'all')).toHaveLength(3);
  });

  it('searches asset names, ignoring upper/lower case', () => {
    expect(names(filterRows(rows, 'CHECK', 'all'))).toEqual(['Checkout']);
  });

  it('searches issue titles and CVE IDs', () => {
    expect(names(filterRows(rows, 'jquery', 'all'))).toEqual(['Blog']);
    expect(names(filterRows(rows, 'cve-2020', 'all'))).toEqual(['Blog']);
  });

  it('keeps only assets with an active issue of the chosen severity', () => {
    expect(names(filterRows(rows, '', 'critical'))).toEqual(['Checkout']);
    // Checkout's low issue is resolved, so it does not count.
    expect(filterRows(rows, '', 'low')).toEqual([]);
  });

  it('combines search and severity', () => {
    expect(filterRows(rows, 'blog', 'critical')).toEqual([]);
  });
});

describe('sortRows', () => {
  it('sorts by risk score, highest first', () => {
    expect(names(sortRows(rows, 'riskScore'))).toEqual([
      'Checkout',
      'Blog',
      'API',
    ]);
  });

  it('sorts by name A to Z', () => {
    expect(names(sortRows(rows, 'name'))).toEqual(['API', 'Blog', 'Checkout']);
  });

  it('does not change the original array', () => {
    sortRows(rows, 'name');
    expect(rows[0].asset.name).toBe('Blog');
  });
});
