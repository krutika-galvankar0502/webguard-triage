import { useMemo, useState } from 'react';
import { useIssuesContext } from '../context/IssuesContext';
import { useDebounce } from '../hooks/useDebounce';
import { buildAssetRows, filterRows, sortRows } from '../lib/assetRows';
import type { SeverityFilter, SortBy } from '../lib/assetRows';
import { AssetsTable } from '../components/AssetsTable';
import { Filters } from '../components/Filters';
import { SummaryCards } from '../components/SummaryCards';
import { RiskScoreHelp } from '../components/RiskScoreHelp';
import { summarize } from '../lib/summary';
import { Loading } from '../components/Loading';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { Button } from '../components/ui/Button';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  useDocumentTitle('Security overview');
  const { status, error, assets, issues, reload } = useIssuesContext();

  // Filter and sort choices only matter on this page, so they live here, not in Context.
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState<SeverityFilter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('riskScore');

  // The search box shows every key press; filtering uses the debounced value.
  const debouncedSearch = useDebounce(search, 300);

  // Only recalculate when the data or a choice changes.
  const allRows = useMemo(
    () => buildAssetRows(assets, issues),
    [assets, issues],
  );
  const rows = useMemo(
    () => sortRows(filterRows(allRows, debouncedSearch, severity), sortBy),
    [allRows, debouncedSearch, severity, sortBy],
  );

  // Headline numbers cover all assets, so they don't change while filtering.
  const summary = useMemo(() => summarize(issues), [issues]);

  function clearFilters() {
    setSearch('');
    setSeverity('all');
  }

  return (
    <>
      <h1 tabIndex={-1}>Security overview</h1>
      <p className={styles.subtitle}>
        Public web assets and their security issues.
      </p>

      {status === 'loading' && <Loading />}
      {status === 'error' && (
        <ErrorState message={error ?? 'Unknown error.'} onRetry={reload} />
      )}

      {status === 'ready' && allRows.length === 0 && (
        <EmptyState
          title="No assets yet"
          message="Assets appear here after their first scan."
        />
      )}

      {status === 'ready' && allRows.length > 0 && (
        <>
          <SummaryCards summary={summary} />

          <Filters
            search={search}
            severity={severity}
            sortBy={sortBy}
            onSearchChange={setSearch}
            onSeverityChange={setSeverity}
            onSortChange={setSortBy}
            onClear={clearFilters}
          />

          <RiskScoreHelp />

          {/* aria-live: screen readers announce the new count after each change. */}
          <p className={styles.count} aria-live="polite">
            Showing {rows.length} of {allRows.length} assets
          </p>

          {rows.length === 0 ? (
            <EmptyState
              title="No assets match your filters"
              message="Try a different search or severity."
            >
              <Button onClick={clearFilters}>Clear filters</Button>
            </EmptyState>
          ) : (
            <AssetsTable rows={rows} />
          )}
        </>
      )}
    </>
  );
}
