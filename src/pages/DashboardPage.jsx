import { useMemo } from 'react';
import { useIssuesContext } from '../context/IssuesContext.js';
import { buildAssetRows, sortByRisk } from '../lib/assetRows.js';
import { AssetsTable } from '../components/AssetsTable.jsx';
import { Loading } from '../components/Loading.jsx';
import { ErrorState } from '../components/ErrorState.jsx';
import { EmptyState } from '../components/EmptyState.jsx';

export function DashboardPage() {
  const { status, error, assets, issues, reload } = useIssuesContext();

  // Only recalculate when the data changes, not on every render.
  const rows = useMemo(
    () => sortByRisk(buildAssetRows(assets, issues)),
    [assets, issues],
  );

  return (
    <>
      <h1>Security overview</h1>
      <p className="muted">Public web assets, riskiest first.</p>

      {status === 'loading' && <Loading />}
      {status === 'error' && <ErrorState message={error} onRetry={reload} />}
      {status === 'ready' && rows.length === 0 && (
        <EmptyState
          title="No assets yet"
          message="Assets appear here after their first scan."
        />
      )}
      {status === 'ready' && rows.length > 0 && <AssetsTable rows={rows} />}
    </>
  );
}
