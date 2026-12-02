import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  message?: string;
  children?: ReactNode;
}

// Shown when there is nothing to list. "children" can hold an extra action, like a button.
export function EmptyState({ title, message, children }: EmptyStateProps) {
  return (
    <div className="state-box">
      <p>
        <strong>{title}</strong>
      </p>
      {message && <p>{message}</p>}
      {children}
    </div>
  );
}
