import './LoadingState.css';

export default function LoadingState({ label = 'Loading content...', compact = false }) {
  return (
    <div
      className={`loading-state ${compact ? 'loading-state--compact' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="loading-state__glyph" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="loading-state__label">{label}</p>
    </div>
  );
}
