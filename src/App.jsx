import { IssuesProvider } from './context/IssuesProvider.jsx';
import { useIssuesContext } from './context/IssuesContext.js';

// Shows the loading result for now. Step 5 replaces this with the dashboard.
function DataStatus() {
  const { status, error, assets, issues, reload } = useIssuesContext();

  if (status === 'loading') return <p>Loading scan results…</p>;

  if (status === 'error') {
    return (
      <div>
        <p>{error}</p>
        <button onClick={reload}>Try again</button>
      </div>
    );
  }

  return (
    <p>
      Loaded {assets.length} assets and {issues.length} issues.
    </p>
  );
}

function App() {
  return (
    <IssuesProvider>
      <h1>WebGuard Triage</h1>
      <DataStatus />
    </IssuesProvider>
  );
}

export default App;
