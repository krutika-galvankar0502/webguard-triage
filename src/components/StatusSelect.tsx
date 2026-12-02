import type { Issue, IssueStatus } from '../types';
import { STATUSES, STATUS_LABELS } from '../types';
import { useIssuesContext } from '../context/IssuesContext';
import styles from './StatusSelect.module.css';

// Dropdown that changes an issue's status. The saving and rollback logic
// lives in useIssues; this component only shows the value and reports changes.
export function StatusSelect({
  issue,
  titleId,
}: {
  issue: Issue;
  titleId: string;
}) {
  const { changeStatus, savingIds } = useIssuesContext();
  const isSaving = savingIds.includes(issue.id);
  const selectId = `${issue.id}-status`;

  return (
    <div className={styles.field}>
      <label htmlFor={selectId}>Status</label>
      {/* aria-describedby: screen readers say which issue this dropdown belongs to.
          Not "disabled" while saving: that would drop keyboard focus.
          aria-disabled says it instead, and changeStatus ignores repeat changes. */}
      <select
        id={selectId}
        value={issue.status}
        aria-describedby={titleId}
        aria-disabled={isSaving}
        onChange={(event) =>
          changeStatus(issue.id, event.target.value as IssueStatus)
        }
      >
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {STATUS_LABELS[status]}
          </option>
        ))}
      </select>
      {isSaving && <span className={styles.saving}>Saving…</span>}
    </div>
  );
}
