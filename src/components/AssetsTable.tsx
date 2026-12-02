import { Link } from 'react-router-dom';
import type { AssetRow } from '../lib/assetRows';

export function AssetsTable({ rows }: { rows: AssetRow[] }) {
  return (
    // On small screens the table scrolls sideways inside this box.
    // tabIndex lets keyboard users focus the box and scroll it with arrow keys.
    <div
      className="table-scroll"
      tabIndex={0}
      role="region"
      aria-label="Assets"
    >
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Asset</th>
            <th scope="col" className="number">
              Risk score
            </th>
            <th scope="col" className="number">
              Active issues
            </th>
            <th scope="col" className="number">
              Overdue
            </th>
            <th scope="col">Environment</th>
            <th scope="col">Owner</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.asset.id}>
              <th scope="row">
                <Link to={`/assets/${row.asset.id}`}>{row.asset.name}</Link>
                <span className="muted small">{row.asset.url}</span>
              </th>
              <td className="number">
                <strong>{row.riskScore}</strong>
              </td>
              <td className="number">{row.activeCount}</td>
              <td className={row.overdueCount > 0 ? 'number danger' : 'number'}>
                {row.overdueCount}
              </td>
              <td>
                {row.asset.environment === 'production'
                  ? 'Production'
                  : 'Staging'}
                {row.asset.internetFacing && (
                  <span className="muted small">Internet-facing</span>
                )}
              </td>
              <td>{row.asset.ownerTeam}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
