import type { Severity } from '../types';
import { Badge } from './ui/Badge';

const LABELS: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

// Domain wrapper: turns a security severity into a generic Badge.
// The ui/ Badge knows nothing about security; this component does.
export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge variant={severity}>{LABELS[severity]}</Badge>;
}
