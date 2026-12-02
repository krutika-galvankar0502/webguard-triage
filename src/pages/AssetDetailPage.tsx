import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useIssuesContext } from '../context/IssuesContext';
import { riskScore } from '../lib/risk';
import { summarize } from '../lib/summary';
import { sortIssues } from '../lib/issues';
import { Card } from '../components/ui/Card';
import { IssueCard } from '../components/IssueCard';
import { Loading } from '../components/Loading';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import styles from './AssetDetailPage.module.css';

export function AssetDetailPage() {
  // The ":id" part of the URL /assets/:id
  const { id } = useParams();
  const { status, error, assets, issues, reload } = useIssuesContext();

  const asset = assets.find((item) => item.id === id);
  // Recalculated from Context, so a status change updates these numbers automatically.
  const assetIssues = useMemo(
    () => issues.filter((issue) => issue.assetId === id),
    [issues, id],
  );
  const sortedIssues = useMemo(() => sortIssues(assetIssues), [assetIssues]);
  const summary = useMemo(() => summarize(assetIssues), [assetIssues]);

  if (status === 'loading') return <Loading message="Loading asset…" />;
  if (status === 'error') {
    return <ErrorState message={error ?? 'Unknown error.'} onRetry={reload} />;
  }
  if (!asset) {
    return (
      <EmptyState
        title="Asset not found"
        message="The link may be out of date."
      >
        <Link to="/">Back to all assets</Link>
      </EmptyState>
    );
  }

  return (
    <>
      <Link to="/" className={styles.back}>
        ← All assets
      </Link>
      <h1>{asset.name}</h1>

      <Card as="section" className={styles.header}>
        <dl className={styles.facts}>
          <div>
            <dt>URL</dt>
            <dd>{asset.url}</dd>
          </div>
          <div>
            <dt>Environment</dt>
            <dd>
              {asset.environment === 'production' ? 'Production' : 'Staging'}
              {asset.internetFacing ? ' · Internet-facing' : ' · Internal'}
            </dd>
          </div>
          <div>
            <dt>Owner team</dt>
            <dd>{asset.ownerTeam}</dd>
          </div>
        </dl>

        <dl className={styles.stats}>
          <div>
            <dt>Risk score</dt>
            <dd className={styles.score}>{riskScore(assetIssues)}</dd>
          </div>
          <div>
            <dt>Active</dt>
            <dd>{summary.activeCount}</dd>
          </div>
          <div>
            <dt>Overdue</dt>
            <dd>{summary.overdueCount}</dd>
          </div>
        </dl>
      </Card>

      <h2 className={styles.issuesHeading}>Issues ({assetIssues.length})</h2>
      {sortedIssues.length === 0 ? (
        <EmptyState
          title="No issues found"
          message="The last scan found nothing on this asset."
        />
      ) : (
        <ul className={styles.list}>
          {sortedIssues.map((issue) => (
            <li key={issue.id}>
              <IssueCard issue={issue} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
