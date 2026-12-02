import { IssuesProvider } from './context/IssuesProvider';
import { DashboardPage } from './pages/DashboardPage';

function App() {
  return (
    <IssuesProvider>
      <header className="header">WebGuard Triage</header>
      <main className="main">
        <DashboardPage />
      </main>
    </IssuesProvider>
  );
}

export default App;
