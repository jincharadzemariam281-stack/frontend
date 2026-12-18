import { CircleAlert, RotateCcw } from 'lucide-react';
import Button from './Button.jsx';
import './ErrorState.css';

export default function ErrorState({
  title = 'Unable to load content',
  message,
  onRetry,
  retryLabel = 'Try again'
}) {
  return (
    <div className="error-state" role="alert">
      <div className="error-state__icon" aria-hidden="true">
        <CircleAlert size={20} strokeWidth={1.75} />
      </div>
      <div className="error-state__body">
        <h3 className="error-state__title">{title}</h3>
        {message && <p className="error-state__message">{message}</p>}
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          <RotateCcw size={14} />
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
