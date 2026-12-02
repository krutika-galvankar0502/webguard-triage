import type { ReactNode } from 'react';
import styles from './Badge.module.css';

export type BadgeVariant =
  'critical' | 'high' | 'medium' | 'low' | 'neutral' | 'success' | 'danger';

interface BadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
}

// A small pill label. The text carries the meaning; color only reinforces it.
export function Badge({ variant, children }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
  );
}
