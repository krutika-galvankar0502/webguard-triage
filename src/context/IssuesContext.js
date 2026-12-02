import { createContext, useContext } from 'react';

// Shared issue data. Filled in by <IssuesProvider>.
export const IssuesContext = createContext(null);

// Any component inside <IssuesProvider> can call this to read the data.
export function useIssuesContext() {
  const value = useContext(IssuesContext);
  if (!value) {
    throw new Error('useIssuesContext must be used inside <IssuesProvider>');
  }
  return value;
}
