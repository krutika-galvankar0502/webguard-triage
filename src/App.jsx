import { IssuesProvider } from './context/IssuesProvider.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';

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
