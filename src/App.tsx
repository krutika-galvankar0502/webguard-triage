import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { IssuesProvider } from './context/IssuesProvider';
import { DashboardPage } from './pages/DashboardPage';
import { AssetDetailPage } from './pages/AssetDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { StatusNotice } from './components/StatusNotice';
import { useRouteFocus } from './hooks/useRouteFocus';
import styles from './App.module.css';

// Routes are separate from <BrowserRouter> so tests can render them inside a MemoryRouter.
export function AppRoutes() {
  useRouteFocus();

  return (
    <IssuesProvider>
      {/* First thing a keyboard user reaches: jump past the header. */}
      <a href="#main" className={styles.skipLink}>
        Skip to main content
      </a>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          WebGuard Triage
        </Link>
      </header>
      {/* tabIndex={-1} lets the skip link move focus here. */}
      <main id="main" tabIndex={-1} className={styles.main}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/assets/:id" element={<AssetDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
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
