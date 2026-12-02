import { Card } from './ui/Card';
import { Button } from './ui/Button';
import styles from './States.module.css';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

// role="alert" makes screen readers read the error out right away.
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <Card className={`${styles.box} ${styles.error}`}>
      <div role="alert">
        <p>
          <strong>Something went wrong.</strong> {message}
        </p>
      </div>
      <Button onClick={onRetry}>Try again</Button>
    </Card>
  );
}
