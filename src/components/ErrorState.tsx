import { Button } from './ui/Button';

// role="alert" makes screen readers read the error out right away.
interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="state-box state-box--error" role="alert">
      <p>
        <strong>Something went wrong.</strong> {message}
      </p>
      <Button onClick={onRetry}>Try again</Button>
    </div>
  );
}
