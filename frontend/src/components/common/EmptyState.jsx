import { Inbox } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No records found',
  description = 'There are no items matching your criteria at this moment.',
  actionText,
  onAction,
  actionIcon,
  icon: CustomIcon,
  className = '',
}) {
  const IconComponent = CustomIcon || Inbox;

  return (
    <div className={`empty-state-container ${className}`}>
      <div className="empty-state-icon-wrapper">
        <IconComponent size={40} className="empty-state-icon" />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-desc">{description}</p>}
      {actionText && onAction && (
        <Button
          variant="primary"
          onClick={onAction}
          icon={actionIcon}
          className="empty-state-action-btn"
        >
          {actionText}
        </Button>
      )}
    </div>
  );
}
