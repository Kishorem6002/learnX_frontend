import { AlertTriangle, RefreshCw } from 'lucide-react';
import Button from './Button';

export default function ErrorState({
  title = 'Failed to load content',
  message = 'An error occurred while communicating with the server. Please verify your connection or try again.',
  onRetry,
  retryText = 'Try Again',
  className = '',
}) {
  return (
    <div className={`error-state-container ${className}`} role="alert">
      <div className="error-state-icon-wrapper">
        <AlertTriangle size={32} className="error-state-icon" />
      </div>
      <h3 className="error-state-title">{title}</h3>
      <p className="error-state-message">{message}</p>
      {onRetry && (
        <Button
          variant="secondary"
          onClick={onRetry}
          icon={RefreshCw}
          className="error-state-retry-btn"
        >
          {retryText}
        </Button>
      )}
    </div>
  );
}
