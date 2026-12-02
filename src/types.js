/**
 * Data shapes used across the app.
 *
 * @typedef {'critical'|'high'|'medium'|'low'} Severity
 * @typedef {'open'|'in_progress'|'resolved'|'accepted_risk'} IssueStatus
 * @typedef {'headers'|'tls'|'vulnerable_library'|'exposed_resource'|'cookies'|'mixed_content'} Category
 *
 * @typedef {Object} Asset
 * @property {string} id
 * @property {string} name
 * @property {string} url
 * @property {'production'|'staging'} environment
 * @property {string} ownerTeam
 * @property {boolean} internetFacing
 *
 * @typedef {Object} Issue
 * @property {string} id
 * @property {string} assetId
 * @property {string} title
 * @property {Category} category
 * @property {Severity} severity
 * @property {string} [cveId]
 * @property {string} description
 * @property {string} recommendation
 * @property {string} discoveredAt  ISO date, created from daysAgo in the mock API
 * @property {IssueStatus} status
 */

// Most severe first, so lists and filters show them in this order.
export const SEVERITIES = ['critical', 'high', 'medium', 'low'];

export const STATUSES = ['open', 'in_progress', 'resolved', 'accepted_risk'];

export const STATUS_LABELS = {
  open: 'Open',
  in_progress: 'In progress',
  resolved: 'Resolved',
  accepted_risk: 'Accepted risk',
};

export const CATEGORY_LABELS = {
  headers: 'Security headers',
  tls: 'TLS / certificates',
  vulnerable_library: 'Vulnerable library',
  exposed_resource: 'Exposed resource',
  cookies: 'Cookies',
  mixed_content: 'Mixed content',
};
