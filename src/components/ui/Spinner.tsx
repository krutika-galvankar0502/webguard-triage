import styles from './Spinner.module.css';

// A rotating ring drawn with SVG. It is decoration only (aria-hidden):
// the text next to it is what screen readers announce.
export function Spinner({ size = 32 }: { size?: number }) {
  return (
    <svg
      className={styles.spinner}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {/* Faint full circle as the track */}
      <circle
        className={styles.track}
        cx="12"
        cy="12"
        r="10"
        fill="none"
        strokeWidth="3"
      />
      {/* A quarter arc on top; rotating the whole SVG makes it spin */}
      <path
        className={styles.arc}
        d="M12 2 a10 10 0 0 1 10 10"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
