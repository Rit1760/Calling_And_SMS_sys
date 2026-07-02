import Link from 'next/link';
import Avatar from '@/components/ui/Avatar/Avatar';
import Badge from '@/components/ui/Badge/Badge';
import Card from '@/components/ui/Card/Card';
import './EngineerStatusList.css';

const STATUS_MAP = { Available: 'online', 'On Call': 'busy', Offline: 'offline' };
const TONE_MAP = { Available: 'success', 'On Call': 'accent', Offline: 'neutral' };

export default function EngineerStatusList({ engineers = [] }) {
  return (
    <Card className="engineer-status" padded>
      <div className="engineer-status__header">
        <h3 className="engineer-status__title">Engineer Status</h3>
        <Link href="/engineers" className="engineer-status__link">
          View all
        </Link>
      </div>
      <ul className="engineer-status__list">
        {engineers.slice(0, 6).map((eng) => (
          <li key={eng.id} className="engineer-status__item">
            <Avatar name={eng.name} size={34} status={STATUS_MAP[eng.status]} />
            <div className="engineer-status__info">
              <span className="engineer-status__name">{eng.name}</span>
              <span className="engineer-status__spec">{eng.specialization}</span>
            </div>
            <Badge tone={TONE_MAP[eng.status]} size="sm">
              {eng.status}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}
