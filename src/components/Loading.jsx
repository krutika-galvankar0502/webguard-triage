// role="status" makes screen readers announce the message.
export function Loading({ message = 'Loading scan results…' }) {
  return (
    <p className="state-box" role="status">
      {message}
    </p>
  );
}
