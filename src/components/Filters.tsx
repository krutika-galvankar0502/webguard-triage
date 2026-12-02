import { SEVERITIES } from '../types';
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
    <div className="filters" role="search">
      <div className="field field--wide">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="search"
          placeholder="Asset, team, issue or CVE"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="field">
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
              {level[0].toUpperCase() + level.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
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

      <button
        type="button"
        className="button button--secondary"
        onClick={onClear}
        disabled={!hasFilters}
      >
        Clear filters
      </button>
    </div>
  );
}
