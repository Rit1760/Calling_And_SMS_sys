'use client';

import Icon from '../Icon/Icon';
import './Toast.css';

const ICON_BY_TYPE = {
  success: 'successCircle',
  error: 'errorCircle',
  warning: 'warning',
  info: 'info',
};

export default function Toast({ type = 'info', title, message, onDismiss }) {
  return (
    <div className={`toast toast--${type}`} role="status">
      <span className="toast__icon">
        <Icon name={ICON_BY_TYPE[type] || 'info'} size={18} />
      </span>
      <div className="toast__content">
        {title && <p className="toast__title">{title}</p>}
        {message && <p className="toast__message">{message}</p>}
      </div>
      <button type="button" className="toast__close" onClick={onDismiss} aria-label="Dismiss notification">
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
