import { SEVERITIES, SEVERITY_LABELS } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import styles from './Filters.module.css';
import { SORT_OPTIONS } from '../lib/assetRows';
import type { SeverityFilter, SortBy } from '../lib/assetRows';

interface FiltersProps {
  search: string;
  severity: SeverityFilter;
  sortBy: SortBy;
  onSearchChange: (value: string) => void;
  onSeverityChange: (value: SeverityFilter) => void;
  onSortChange: (value: SortBy) => void;
  onClear: () => void;
}

// Controlled inputs: the page owns the values, this component shows them
// and reports changes back through the on... props.
export function Filters({
  search,
  severity,
  sortBy,
  onSearchChange,
  onSeverityChange,
  onSortChange,
  onClear,
}: FiltersProps) {
  const hasFilters = search !== '' || severity !== 'all';

  return (
    <Card className={styles.filters}>
      <div className={styles.row} role="search">
        <div className={`${styles.field} ${styles.wide}`}>
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="search"
            placeholder="Asset, team, issue or CVE"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="severity">Severity</label>
          <select
            id="severity"
            value={severity}
            // A <select> value is always a plain string; we know it's one of our options.
            onChange={(event) =>
              onSeverityChange(event.target.value as SeverityFilter)
            }
          >
            <option value="all">All</option>
            {SEVERITIES.map((level) => (
              <option key={level} value={level}>
                {SEVERITY_LABELS[level]}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="sort">Sort by</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value as SortBy)}
          >
            {Object.entries(SORT_OPTIONS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <Button variant="secondary" onClick={onClear} disabled={!hasFilters}>
          Clear filters
        </Button>
      </div>
    </Card>
  );
}
