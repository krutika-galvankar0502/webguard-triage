import { useEffect } from 'react';

// Sets the browser tab title, e.g. "Checkout · WebGuard Triage".
// Screen readers also read the new title when the page changes.
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · WebGuard Triage`;
  }, [title]);
}
