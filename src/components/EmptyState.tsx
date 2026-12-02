import type { ReactNode } from 'react';
import { Card } from './ui/Card';
import styles from './States.module.css';

interface EmptyStateProps {
  title: string;
  message?: string;
  children?: ReactNode;
}

// Shown when there is nothing to list. "children" can hold an extra action, like a button.
export function EmptyState({ title, message, children }: EmptyStateProps) {
  return (
    <Card className={styles.box}>
      <p>
        <strong>{title}</strong>
      </p>
      {message && <p>{message}</p>}
      {children}
    </Card>
  );
}
