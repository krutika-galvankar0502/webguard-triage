import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { IssuesProvider } from './context/IssuesProvider';
import { DashboardPage } from './pages/DashboardPage';
import { AssetDetailPage } from './pages/AssetDetailPage';
import { EmptyState } from './components/EmptyState';
import { StatusNotice } from './components/StatusNotice';

// Routes are separate from <BrowserRouter> so tests can render them inside a MemoryRouter.
export function AppRoutes() {
  return (
    <IssuesProvider>
      <header className="header">
        <Link to="/" className="brand">
          WebGuard Triage
        </Link>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/assets/:id" element={<AssetDetailPage />} />
          <Route
            path="*"
            element={
              <EmptyState title="Page not found">
                <Link to="/">Back to dashboard</Link>
              </EmptyState>
            }
          />
        </Routes>
      </main>
      <StatusNotice />
    </IssuesProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
