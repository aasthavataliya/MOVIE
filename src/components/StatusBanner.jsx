export default function StatusBanner({ type = 'empty', title, message, onRetry }) {
  return (
    <div
      className={`status-box ${type === 'error' ? 'status-error' : ''}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      {type === 'loading' && <div className="spinner" aria-hidden="true" />}
      {title && <h3>{title}</h3>}
      <p className="muted-text">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}