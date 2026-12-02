import { useIssues } from '../hooks/useIssues.js';
import { IssuesContext } from './IssuesContext.js';

// Loads the data once and shares it with every page,
// so a change on one page is already there on the other.
export function IssuesProvider({ children }) {
  const issuesData = useIssues();
  return (
    <IssuesContext.Provider value={issuesData}>
      {children}
    </IssuesContext.Provider>
  );
}
