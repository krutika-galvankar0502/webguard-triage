// Data shapes used across the app.

export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type IssueStatus = 'open' | 'in_progress' | 'resolved' | 'accepted_risk';
export type Category =
  | 'headers'
  | 'tls'
  | 'vulnerable_library'
  | 'exposed_resource'
  | 'cookies'
  | 'mixed_content';

export interface Asset {
  id: string;
  name: string;
  url: string;
  environment: 'production' | 'staging';
  ownerTeam: string;
  internetFacing: boolean;
}

export interface Issue {
  id: string;
  assetId: string;
  title: string;
  category: Category;
  severity: Severity;
  cveId?: string; // optional: only vulnerable libraries have one
  description: string;
  recommendation: string;
  discoveredAt: string; // ISO date, created from daysAgo in the mock API
  status: IssueStatus;
}

// Most severe first, so lists and filters show them in this order.
export const SEVERITIES: Severity[] = ['critical', 'high', 'medium', 'low'];

export const SEVERITY_LABELS: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export const STATUSES: IssueStatus[] = [
  'open',
  'in_progress',
  'resolved',
  'accepted_risk',
];

export const STATUS_LABELS: Record<IssueStatus, string> = {
  open: 'Open',
  in_progress: 'In progress',
  resolved: 'Resolved',
  accepted_risk: 'Accepted risk',
};

export const CATEGORY_LABELS: Record<Category, string> = {
  headers: 'Security headers',
  tls: 'TLS / certificates',
  vulnerable_library: 'Vulnerable library',
  exposed_resource: 'Exposed resource',
  cookies: 'Cookies',
  mixed_content: 'Mixed content',
};
