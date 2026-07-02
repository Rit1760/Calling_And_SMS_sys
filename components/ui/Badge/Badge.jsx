import './Badge.css';

/**
 * Small status/priority pill. tone maps to semantic colors.
 * tone: neutral | accent | success | warning | danger | info | critical
 */
export default function Badge({ children, tone = 'neutral', dot = false, size = 'md', className = '' }) {
  return (
    <span className={`badge badge--${tone} badge--${size} ${className}`}>
      {dot && <span className="badge__dot" />}
      {children}
    </span>
  );
}

/** Maps common domain statuses to a tone automatically. */
export function statusTone(status) {
  const map = {
    Active: 'success', Open: 'info', Assigned: 'accent', Pending: 'warning',
    'In Progress': 'accent', Completed: 'success', Closed: 'neutral', Cancelled: 'danger',
    Expired: 'danger', 'Expiring Soon': 'warning', Inactive: 'neutral', Disabled: 'danger',
    Paid: 'success', Unpaid: 'warning', Overdue: 'danger', Delivered: 'success',
    Failed: 'danger', Bounced: 'danger', Operational: 'success', 'Under Maintenance': 'warning',
    Down: 'danger', Available: 'success', 'On Call': 'accent', Offline: 'neutral',
    Low: 'neutral', Medium: 'info', High: 'warning', Critical: 'critical',
  };
  return map[status] || 'neutral';
}
