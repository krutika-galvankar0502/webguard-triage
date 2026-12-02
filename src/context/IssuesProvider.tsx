import type { ReactNode } from 'react';
import { useIssues } from '../hooks/useIssues';
import { IssuesContext } from './IssuesContext';

// Loads the data once and shares it with every page,
// so a change on one page is already there on the other.
export function IssuesProvider({ children }: { children: ReactNode }) {
  const issuesData = useIssues();
  return (
    <IssuesContext.Provider value={issuesData}>
      {children}
    </IssuesContext.Provider>
  );
}
