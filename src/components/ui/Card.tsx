import type { ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  // Which HTML element to render, so the card can be a list item or a section
  // and still keep the right meaning for screen readers.
  as?: 'div' | 'section' | 'article' | 'li';
  className?: string;
}

// A bordered surface that groups related content.
export function Card({
  children,
  as: Element = 'div',
  className = '',
}: CardProps) {
  return (
    <Element className={`${styles.card} ${className}`}>{children}</Element>
  );
}
