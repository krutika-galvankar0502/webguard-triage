import type { Asset, Issue } from '../types';

// Small, hand-made data for component tests: 2 assets, 3 issues.
// Checkout: critical (10) + high (5) = risk score 15.
// Blog: one low issue = risk score 1.

const today = new Date().toISOString();

export const testAssets: Asset[] = [
  {
    id: 'a1',
    name: 'Checkout',
    url: 'https://checkout.example.com',
    environment: 'production',
    ownerTeam: 'Payments',
    internetFacing: true,
  },
  {
    id: 'a2',
    name: 'Blog',
    url: 'https://blog.example.com',
    environment: 'production',
    ownerTeam: 'Growth',
    internetFacing: true,
  },
];

export const testIssues: Issue[] = [
  {
    id: 'i1',
    assetId: 'a1',
    title: 'Public /.env file',
    category: 'exposed_resource',
    severity: 'critical',
    description: 'An environment file is publicly downloadable.',
    recommendation: 'Remove it from the web root.',
    discoveredAt: today,
    status: 'open',
  },
  {
    id: 'i2',
    assetId: 'a1',
    title: 'TLS 1.0 enabled',
    category: 'tls',
    severity: 'high',
    description: 'Old TLS versions are accepted.',
    recommendation: 'Allow only TLS 1.2 and 1.3.',
    discoveredAt: today,
    status: 'open',
  },
  {
    id: 'i3',
    assetId: 'a2',
    title: 'Missing X-Frame-Options header',
    category: 'headers',
    severity: 'low',
    description: 'The page can be framed by other sites.',
    recommendation: 'Send X-Frame-Options: DENY.',
    discoveredAt: today,
    status: 'open',
  },
];
