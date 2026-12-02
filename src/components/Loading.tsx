// role="status" makes screen readers announce the message.
export function Loading({
  message = 'Loading scan results…',
}: {
  message?: string;
}) {
  return (
    <p className="state-box" role="status">
      {message}
    </p>
  );
}
