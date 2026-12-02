import { Card } from './ui/Card';
import { Spinner } from './ui/Spinner';
import styles from './States.module.css';

// The spinner is for sighted users; role="status" makes screen readers announce the text.
export function Loading({
  message = 'Loading scan results…',
}: {
  message?: string;
}) {
  return (
    <Card className={styles.box}>
      <Spinner />
      <p role="status">{message}</p>
    </Card>
  );
}
