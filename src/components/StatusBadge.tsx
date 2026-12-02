import type { IssueStatus } from '../types';
import { STATUS_LABELS } from '../types';
import { Badge } from './ui/Badge';
import type { BadgeVariant } from './ui/Badge';

const VARIANTS: Record<IssueStatus, BadgeVariant> = {
  open: 'neutral',
  in_progress: 'neutral',
  resolved: 'success',
  accepted_risk: 'neutral',
};

// Domain wrapper: shows an issue status as a Badge.
export function StatusBadge({ status }: { status: IssueStatus }) {
  return <Badge variant={VARIANTS[status]}>{STATUS_LABELS[status]}</Badge>;
}
