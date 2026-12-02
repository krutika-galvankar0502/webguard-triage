import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary';

// Accepts every normal <button> prop (onClick, disabled, aria-*, ...) plus a variant.
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  variant = 'primary',
  className = '',
  ...rest
}: ButtonProps) {
  // type="button" by default, so a button inside a form never submits it by accident.
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${className}`}
      {...rest}
    />
  );
}
