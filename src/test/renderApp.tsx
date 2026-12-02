import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';

// Renders the whole app at a given URL.
// MemoryRouter keeps the URL in memory instead of the real browser address bar.
export function renderApp(url = '/') {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}
