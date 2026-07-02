import Icon from '@/components/ui/Icon/Icon';
import Card from '@/components/ui/Card/Card';
import './RecentActivity.css';

const ICON_BY_TYPE = {
  call: 'calls',
  ticket: 'serviceReport',
  report: 'installReport',
  invoice: 'invoices',
  sms: 'sms',
  user: 'users',
};

export default function RecentActivity({ items = [] }) {
  return (
    <Card className="recent-activity" padded>
      <div className="recent-activity__header">
        <h3 className="recent-activity__title">Recent Activity</h3>
        <span className="recent-activity__count">{items.length} updates</span>
      </div>
      <ul className="recent-activity__list">
        {items.map((item) => (
          <li key={item.id} className="recent-activity__item">
            <span className="recent-activity__icon">
              <Icon name={ICON_BY_TYPE[item.type] || 'notifications'} size={15} />
            </span>
            <div className="recent-activity__content">
              <p className="recent-activity__text">{item.text}</p>
              <span className="recent-activity__time">{item.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
