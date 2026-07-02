import Icon from '../Icon/Icon';
import Button from '../Button/Button';
import './EmptyState.css';

export default function EmptyState({
  icon = 'grid',
  title = 'Nothing here yet',
  description = '',
  actionLabel,
  onAction,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        <Icon name={icon} size={28} />
      </div>
      <h3 className="empty-state__title">{title}</h3>
      {description && <p className="empty-state__description">{description}</p>}
      {actionLabel && (
        <Button variant="primary" size="sm" onClick={onAction} icon={<Icon name="plus" size={16} />}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
