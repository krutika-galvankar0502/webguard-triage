import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// When the user moves to another page inside the app, scroll to the top and
// move keyboard focus to the new page's <h1>. Without this, screen reader users
// hear nothing when the page changes, and focus stays on a link that is gone.
// Skipped on the very first load, where the browser already starts at the top.
export function useRouteFocus() {
  const { pathname } = useLocation();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>('main h1')?.focus();
  }, [pathname]);
}
