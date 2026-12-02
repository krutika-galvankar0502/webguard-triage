import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <>
      <h1 tabIndex={-1}>Page not found</h1>
      <EmptyState title="Nothing here" message="The link may be out of date.">
        <Link to="/">Back to dashboard</Link>
      </EmptyState>
    </>
  );
}
