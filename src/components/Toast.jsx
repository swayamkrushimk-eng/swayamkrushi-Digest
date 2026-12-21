export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast no-print" id="toast" role="status" aria-live="polite">
      {message}
    </div>
  );
}
