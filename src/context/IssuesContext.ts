import { createContext, useContext } from 'react';
import type { IssuesState } from '../hooks/useIssues';

// Shared issue data. Filled in by <IssuesProvider>; null until then.
export const IssuesContext = createContext<IssuesState | null>(null);

// Any component inside <IssuesProvider> can call this to read the data.
export function useIssuesContext(): IssuesState {
  const value = useContext(IssuesContext);
  if (!value) {
    throw new Error('useIssuesContext must be used inside <IssuesProvider>');
  }
  return value;
}
