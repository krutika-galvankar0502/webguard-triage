import { Link } from 'react-router-dom';
import type { AssetRow } from '../lib/assetRows';
import styles from './AssetsTable.module.css';

export function AssetsTable({ rows }: { rows: AssetRow[] }) {
  return (
    <>
      {/* Visible on small screens only. Screen readers don't need it: they read the table cell by cell. */}
      <p className={styles.hint} aria-hidden="true">
        Swipe to see all columns →
      </p>
      {/* On small screens the table scrolls sideways inside this box.
          tabIndex lets keyboard users focus the box and scroll it with arrow keys. */}
      <div
        className={styles.scroll}
        tabIndex={0}
        role="region"
        aria-label="Assets"
      >
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Asset</th>
              <th scope="col" className={styles.number}>
                Risk score
              </th>
              <th scope="col" className={styles.number}>
                Active issues
              </th>
              <th scope="col" className={styles.number}>
                Overdue
              </th>
              <th scope="col" className={styles.afterNumbers}>
                Environment
              </th>
              <th scope="col">Owner</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.asset.id}>
                <th scope="row">
                  <Link to={`/assets/${row.asset.id}`}>{row.asset.name}</Link>
                  <span className={styles.sub}>{row.asset.url}</span>
                </th>
                <td className={styles.number}>
                  <strong>{row.riskScore}</strong>
                </td>
                <td className={styles.number}>{row.activeCount}</td>
                <td
                  className={
                    row.overdueCount > 0
                      ? `${styles.number} ${styles.danger}`
                      : styles.number
                  }
                >
                  {row.overdueCount}
                </td>
                <td className={styles.afterNumbers}>
                  {row.asset.environment === 'production'
                    ? 'Production'
                    : 'Staging'}
                  {row.asset.internetFacing && (
                    <span className={styles.sub}>Internet-facing</span>
                  )}
                </td>
                <td>{row.asset.ownerTeam}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
