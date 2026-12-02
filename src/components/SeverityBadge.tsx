import type { Severity } from '../types';
import { SEVERITY_LABELS } from '../types';
import { Badge } from './ui/Badge';

// Domain wrapper: turns a security severity into a generic Badge.
// The ui/ Badge knows nothing about security; this component does.
export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge variant={severity}>{SEVERITY_LABELS[severity]}</Badge>;
}
